import { clinic } from '@/content/clinic';
import {
  addDays,
  clinicToday,
  daysBetween,
  isDateString,
  toHHMM,
  toMinutes,
  weekdayOf,
  zonedToUtc,
} from './time';

/**
 * The slot grid for one calendar date, before any bookings are considered.
 * Returns [] on days the clinic is closed.
 */
export function slotGridFor(dateStr) {
  const day = clinic.hours.find((h) => h.day === weekdayOf(dateStr));
  if (!day || day.closed) return [];

  const step = clinic.slotMinutes;
  const open = toMinutes(day.open);
  const close = toMinutes(day.close);
  const breakStart = clinic.breakWindow ? toMinutes(clinic.breakWindow.start) : null;
  const breakEnd = clinic.breakWindow ? toMinutes(clinic.breakWindow.end) : null;

  const out = [];
  for (let m = open; m + step <= close; m += step) {
    // Drop any slot that overlaps the lunch break at all.
    const overlapsBreak =
      breakStart !== null && m < breakEnd && m + step > breakStart;
    if (!overlapsBreak) out.push(toHHMM(m));
  }
  return out;
}

/** Why a given date cannot be booked, or null if it can. */
export function dateRejection(dateStr) {
  if (!isDateString(dateStr)) return 'Please choose a valid date.';

  const today = clinicToday();
  const delta = daysBetween(today, dateStr);

  if (delta < 0) return 'That date is in the past.';
  if (delta > clinic.maxAdvanceDays) {
    return `We only take bookings up to ${clinic.maxAdvanceDays} days ahead. Please call us for anything further out.`;
  }
  if (slotGridFor(dateStr).length === 0) {
    return `The clinic is closed on ${weekdayOf(dateStr)}s. Please pick another day.`;
  }
  return null;
}

/**
 * Combine the grid, the lead-time rule and existing bookings into the
 * shape the booking UI renders: one entry per slot with its status.
 *
 * `taken` is a Map of 'HH:mm' → number of seats already booked.
 */
export function buildAvailability(dateStr, taken = new Map()) {
  const grid = slotGridFor(dateStr);
  const cutoff = Date.now() + clinic.minLeadHours * 3600 * 1000;

  return grid.map((time) => {
    const booked = taken.get(time) || 0;
    const seatsLeft = Math.max(0, clinic.slotCapacity - booked);
    const startsAt = zonedToUtc(dateStr, time);

    let status = 'available';
    let reason = null;

    if (startsAt.getTime() < cutoff) {
      status = 'unavailable';
      reason =
        startsAt.getTime() < Date.now()
          ? 'Already passed'
          : `Needs ${clinic.minLeadHours}h notice`;
    } else if (seatsLeft === 0) {
      status = 'unavailable';
      reason = 'Fully booked';
    }

    return { time, status, reason, seatsLeft };
  });
}

/** Dates the picker should grey out entirely (closed days within the window). */
export function closedDatesInWindow() {
  const today = clinicToday();
  const out = [];
  for (let i = 0; i <= clinic.maxAdvanceDays; i += 1) {
    const d = addDays(today, i);
    if (slotGridFor(d).length === 0) out.push(d);
  }
  return out;
}

export const bookingWindow = () => {
  const today = clinicToday();
  return { min: today, max: addDays(today, clinic.maxAdvanceDays) };
};
