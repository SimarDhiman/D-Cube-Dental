/**
 * Timezone helpers.
 *
 * The clinic's calendar is always reasoned about in *clinic local* time, not
 * the server's. A container in UTC and a laptop in IST must agree on what
 * "2026-09-01 at 10:00" means, so every conversion goes through here.
 */

// NEXT_PUBLIC_ variant so the browser-side calendar agrees with the server
// about which day "today" is. Both should be set to the same value.
export const CLINIC_TZ =
  process.env.NEXT_PUBLIC_CLINIC_TIMEZONE ||
  process.env.CLINIC_TIMEZONE ||
  'Asia/Kolkata';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

export const isDateString = (v) => typeof v === 'string' && DATE_RE.test(v);
export const isTimeString = (v) => typeof v === 'string' && TIME_RE.test(v);

/** Offset of `tz` from UTC, in ms, at the given instant. */
function tzOffsetMs(instant, tz) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
    .formatToParts(instant)
    .reduce((acc, p) => {
      acc[p.type] = p.value;
      return acc;
    }, {});

  const asUtc = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour) % 24,
    Number(parts.minute),
    Number(parts.second)
  );

  return asUtc - instant.getTime();
}

/**
 * Turn a clinic-local wall time into a real UTC instant.
 * `zonedToUtc('2026-09-01', '10:00')` → the Date for 10:00 IST that day.
 */
export function zonedToUtc(dateStr, timeStr, tz = CLINIC_TZ) {
  const naive = new Date(`${dateStr}T${timeStr}:00Z`);
  // Two passes settles the rare case where the offset changes across the guess.
  let instant = new Date(naive.getTime() - tzOffsetMs(naive, tz));
  instant = new Date(naive.getTime() - tzOffsetMs(instant, tz));
  return instant;
}

/** Today's date in the clinic's timezone, as YYYY-MM-DD. */
export function clinicToday(tz = CLINIC_TZ) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

/** Weekday name ('Monday' … 'Sunday') for a YYYY-MM-DD calendar date. */
export function weekdayOf(dateStr) {
  // Noon UTC keeps us clear of any date rollover at the boundaries.
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    weekday: 'long',
  }).format(new Date(`${dateStr}T12:00:00Z`));
}

/** Add whole days to a YYYY-MM-DD string, returning YYYY-MM-DD. */
export function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Whole days between two YYYY-MM-DD strings (b - a). */
export function daysBetween(a, b) {
  const ms = new Date(`${b}T12:00:00Z`) - new Date(`${a}T12:00:00Z`);
  return Math.round(ms / 86400000);
}

const toMinutes = (t) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

const toHHMM = (mins) =>
  `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;

export { toMinutes, toHHMM };

/** '14:30' → '2:30 PM' */
export function formatTime12(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, '0')} ${suffix}`;
}

/** '2026-09-01' → 'Tuesday, 1 September 2026' */
export function formatDateLong(dateStr) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${dateStr}T12:00:00Z`));
}
