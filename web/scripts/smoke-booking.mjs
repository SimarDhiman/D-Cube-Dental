/**
 * Booking smoke test.
 *
 * Spins up an in-memory MongoDB, points a freshly-built Next server at it,
 * and drives the real API: a good booking, a duplicate on the same slot, and
 * a concurrent burst on one slot. Notifications stay unconfigured, so they
 * log instead of sending.
 *
 *   node scripts/smoke-booking.mjs
 */
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';
import { MongoMemoryServer } from 'mongodb-memory-server';

const PORT = 3311;
const BASE = `http://127.0.0.1:${PORT}`;

let pass = 0;
let fail = 0;

function check(label, ok, detail = '') {
  if (ok) {
    pass += 1;
    console.log(`  PASS  ${label}`);
  } else {
    fail += 1;
    console.log(`  FAIL  ${label}${detail ? ` — ${detail}` : ''}`);
  }
}

/**
 * A non-Sunday day at least two days out, so the lead-time rule is satisfied.
 * Sunday is excluded here only so this date's full-hours grid stays distinct
 * from the dedicated Sunday-hours checks further down.
 */
function pickDate() {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + 2);
  while (d.getUTCDay() === 0) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/**
 * The API rate-limits per client IP, so each test group sends a distinct
 * X-Forwarded-For. Otherwise one group's traffic exhausts the next group's
 * budget and every later assertion sees a 429.
 */
const post = (body, ip = '203.0.113.1') =>
  fetch(`${BASE}/api/appointments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip },
    body: JSON.stringify(body),
  }).then(async (r) => ({ status: r.status, body: await r.json() }));

const mongo = await MongoMemoryServer.create();
const uri = mongo.getUri('dcube-test');
console.log(`\nin-memory mongo: ${uri}\n`);

// Spawn the Next binary directly rather than through `npx`/a shell. On Windows
// a shell wrapper means kill() reaps the wrapper and orphans the real server,
// which then squats the port and poisons the next run.
const nextBin = fileURLToPath(
  new URL('../node_modules/next/dist/bin/next', import.meta.url)
);

const server = spawn(process.execPath, [nextBin, 'start', '-p', String(PORT)], {
  env: {
    ...process.env,
    MONGODB_URI: uri,
    WHATSAPP_PROVIDER: 'none',
    NODE_ENV: 'production',
  },
  stdio: ['ignore', 'pipe', 'pipe'],
});

/** Next spawns a worker of its own, so kill the whole tree. */
function killServer() {
  if (server.exitCode !== null || server.signalCode) return;
  if (process.platform === 'win32') {
    spawnSync('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    try {
      process.kill(-server.pid, 'SIGKILL');
    } catch {
      server.kill('SIGKILL');
    }
  }
}

process.on('exit', killServer);

const serverLog = [];
server.stdout.on('data', (d) => serverLog.push(String(d)));
server.stderr.on('data', (d) => serverLog.push(String(d)));

try {
  // Wait for the server to answer.
  for (let i = 0; i < 60; i += 1) {
    try {
      const r = await fetch(BASE, { signal: AbortSignal.timeout(1500) });
      if (r.ok) break;
    } catch {
      /* not up yet */
    }
    await sleep(1000);
  }

  const date = pickDate();
  console.log(`booking date under test: ${date}\n`);

  // ---------- 1. availability is live, not degraded ----------
  const avail = await fetch(`${BASE}/api/availability?date=${date}`).then((r) => r.json());
  check('availability reaches the database', avail.degraded === false, `degraded=${avail.degraded}`);
  check('availability returns slots', avail.slots?.length > 0, `${avail.slots?.length} slots`);

  const target = avail.slots.find((s) => s.status === 'available');
  check('at least one slot is bookable', Boolean(target));

  // ---------- 2. a real booking succeeds ----------
  const base = {
    name: 'Priya Sharma',
    phone: '98765 43210',
    email: 'priya@example.com',
    complaint: 'Sharp pain in a lower back tooth when drinking cold water.',
    service: 'Root Canal Treatment',
    date,
    time: target.time,
  };

  const first = await post(base, '203.0.113.10');
  check('booking is created', first.status === 201 && first.body.ok === true,
    `HTTP ${first.status} ${JSON.stringify(first.body).slice(0, 160)}`);
  check('a reference is issued', /^DC-[A-Z2-9]{6}$/.test(first.body.reference || ''),
    first.body.reference);

  // ---------- 3. the slot now reads as taken ----------
  const after = await fetch(`${BASE}/api/availability?date=${date}`).then((r) => r.json());
  const slotNow = after.slots.find((s) => s.time === target.time);
  check('booked slot flips to unavailable', slotNow?.status === 'unavailable',
    `status=${slotNow?.status}`);
  check('reason says fully booked', slotNow?.reason === 'Fully booked', slotNow?.reason);

  // ---------- 4. a second booking on the same slot is refused ----------
  const dupe = await post({ ...base, name: 'Second Patient', phone: '9000011111' }, '203.0.113.11');
  check('duplicate booking is rejected with 409', dupe.status === 409,
    `HTTP ${dupe.status} ${JSON.stringify(dupe.body).slice(0, 160)}`);

  // ---------- 5. concurrent burst on one slot ----------
  const nextFree = after.slots.find((s) => s.status === 'available' && s.time !== target.time);
  if (nextFree) {
    const burst = await Promise.all(
      Array.from({ length: 5 }, (_, i) =>
        post(
          {
            ...base,
            name: `Racer ${i}`,
            phone: `900002222${i}`,
            time: nextFree.time,
          },
          `203.0.113.2${i}` // distinct IPs — this tests the seat lock, not the limiter
        )
      )
    );
    const created = burst.filter((r) => r.status === 201).length;
    check('exactly one of 5 concurrent requests wins the slot', created === 1,
      `${created} created; statuses ${burst.map((b) => b.status).join(',')}`);
  }

  // ---------- 6. Sunday's reduced hours (3pm-8pm) and past-date guard ----------
  const sunday = (() => {
    const d = new Date(`${date}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + 7); // a Sunday comfortably past the lead-time cutoff
    while (d.getUTCDay() !== 0) d.setUTCDate(d.getUTCDate() + 1);
    return d.toISOString().slice(0, 10);
  })();

  const sundayGrid = await fetch(`${BASE}/api/availability?date=${sunday}`).then((r) => r.json());
  check('Sunday is not closed', sundayGrid.closed === false, JSON.stringify(sundayGrid.reason));
  check('Sunday slots start at 15:00', sundayGrid.slots?.[0]?.time === '15:00',
    sundayGrid.slots?.[0]?.time);
  check('Sunday slots end at 19:30 (last slot before 20:00 close)',
    sundayGrid.slots?.at(-1)?.time === '19:30', sundayGrid.slots?.at(-1)?.time);

  const beforeSundayHours = await post({ ...base, date: sunday, time: '10:00' }, '203.0.113.30');
  check('a Sunday morning time (before 3pm) is refused', beforeSundayHours.status === 422,
    `HTTP ${beforeSundayHours.status} ${JSON.stringify(beforeSundayHours.body.errors || {})}`);

  const sundayBooking = await post({ ...base, date: sunday, time: '16:00' }, '203.0.113.32');
  check('a Sunday afternoon booking succeeds', sundayBooking.status === 201,
    `HTTP ${sundayBooking.status} ${JSON.stringify(sundayBooking.body).slice(0, 160)}`);

  const past = await post({ ...base, date: '2020-01-01', time: '10:00' }, '203.0.113.31');
  check('booking in the past is refused', past.status === 422,
    `HTTP ${past.status} ${JSON.stringify(past.body.errors || {})}`);

  // ---------- 7. rate limiting kicks in ----------
  const spam = [];
  for (let i = 0; i < 8; i += 1) {
    spam.push(await post({ ...base, name: `Spam ${i}`, time: target.time }, '203.0.113.99'));
  }
  check('rate limiter returns 429 after repeated attempts',
    spam.some((r) => r.status === 429),
    `statuses ${spam.map((s) => s.status).join(',')}`);
} finally {
  killServer();
  await mongo.stop();
}

console.log(`\n${pass} passed, ${fail} failed\n`);
if (fail > 0) {
  console.log('--- server log tail ---');
  console.log(serverLog.join('').split('\n').slice(-30).join('\n'));
}
process.exit(fail > 0 ? 1 : 0);
