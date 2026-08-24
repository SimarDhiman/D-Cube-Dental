/**
 * `npm run dev:db` — runs the site with a real, working local MongoDB.
 *
 * `MongoMemoryServer` is used purely as a convenient way to download and run
 * an actual `mongod` binary with zero manual setup — no Atlas account, no
 * installer, no admin rights. It is pointed at a fixed on-disk directory
 * (`.local-db/`, gitignored), so unlike a normal in-memory test instance,
 * data written here is real and survives across restarts of this script.
 * It exists only on this machine — for a deployed site, set MONGODB_URI to a
 * real MongoDB Atlas connection string instead (see .env.example).
 *
 *   npm run dev:db          # start the site + local database together
 *   npm run dev:inspect     # (separate terminal) list what has been booked
 */
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { LOCAL_MONGO_PORT, LOCAL_MONGO_URI } from './local-db-config.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(HERE, '..', '.local-db');

async function main() {
  console.log('\n  Starting local MongoDB…');

  // mongodb-memory-server expects dbPath to already exist — it does not
  // create it on first run.
  await mkdir(DB_PATH, { recursive: true });

  const mongo = await MongoMemoryServer.create({
    instance: {
      port: LOCAL_MONGO_PORT,
      dbPath: DB_PATH,
      dbName: 'dcube-dev',
      storageEngine: 'wiredTiger',
    },
  });

  console.log(`  ✓ MongoDB running at ${LOCAL_MONGO_URI}`);
  console.log(`  ✓ Data is stored on disk in ${DB_PATH} and survives restarts`);
  console.log('  Run `npm run dev:inspect` in another terminal to see saved bookings.\n');

  const nextBin = path.join(HERE, '..', 'node_modules', 'next', 'dist', 'bin', 'next');
  const next = spawn(process.execPath, [nextBin, 'dev'], {
    cwd: path.join(HERE, '..'),
    env: {
      ...process.env,
      MONGODB_URI: LOCAL_MONGO_URI,
      CLINIC_TIMEZONE: process.env.CLINIC_TIMEZONE || 'Asia/Kolkata',
      NEXT_PUBLIC_CLINIC_TIMEZONE: process.env.NEXT_PUBLIC_CLINIC_TIMEZONE || 'Asia/Kolkata',
    },
    stdio: 'inherit',
  });

  let shuttingDown = false;
  const shutdown = async () => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log('\n  Shutting down…');
    if (process.platform === 'win32') {
      spawnSync('taskkill', ['/pid', String(next.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      try {
        process.kill(-next.pid, 'SIGTERM');
      } catch {
        next.kill('SIGTERM');
      }
    }
    await mongo.stop();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
  next.on('exit', shutdown);
}

main().catch((err) => {
  console.error('Failed to start the local dev database:', err);
  process.exit(1);
});
