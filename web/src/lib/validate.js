import { services } from '@/content/services';
import { dateRejection, slotGridFor } from './slots';
import { isTimeString } from './time';

const DEFAULT_CC = process.env.DEFAULT_COUNTRY_CODE || '91';

/**
 * Normalise Indian-style input into E.164 digits (no '+').
 * Accepts '9876543210', '09876543210', '+91 98765 43210', '91-9876543210'.
 * Returns null when it cannot be made into something dialable.
 */
export function normalisePhone(raw) {
  if (typeof raw !== 'string') return null;

  let digits = raw.replace(/[^\d+]/g, '');
  const hadPlus = digits.startsWith('+');
  digits = digits.replace(/\+/g, '');

  if (!hadPlus) {
    if (digits.length === 10) digits = DEFAULT_CC + digits;
    else if (digits.length === 11 && digits.startsWith('0')) {
      digits = DEFAULT_CC + digits.slice(1);
    }
  }

  // E.164 allows 8–15 digits including the country code.
  if (!/^\d{8,15}$/.test(digits)) return null;
  return digits;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates the booking payload. Returns { ok, data } or { ok:false, errors }
 * where `errors` is keyed by field name so the form can render them inline.
 */
export function validateBooking(input) {
  const errors = {};
  const body = input && typeof input === 'object' ? input : {};

  const name = String(body.name ?? '').trim();
  if (name.length < 2) errors.name = 'Please enter your full name.';
  else if (name.length > 120) errors.name = 'That name is too long.';

  const phone = normalisePhone(body.phone);
  if (!phone) {
    errors.phone = 'Enter a valid mobile number, e.g. 98765 43210.';
  }

  const email = String(body.email ?? '').trim();
  if (email && !EMAIL_RE.test(email)) {
    errors.email = 'That email address does not look right.';
  }

  const complaint = String(body.complaint ?? '').trim();
  if (complaint.length < 5) {
    errors.complaint = 'Tell us briefly what is troubling you.';
  } else if (complaint.length > 1200) {
    errors.complaint = 'Please keep this under 1200 characters.';
  }

  const service = String(body.service ?? '').trim();
  if (service && !services.some((s) => s.title === service)) {
    errors.service = 'Choose a treatment from the list.';
  }

  const date = String(body.date ?? '').trim();
  const dateError = dateRejection(date);
  if (dateError) errors.date = dateError;

  const time = String(body.time ?? '').trim();
  if (!isTimeString(time)) {
    errors.time = 'Pick a time slot.';
  } else if (!dateError && !slotGridFor(date).includes(time)) {
    errors.time = 'That time is not one of our appointment slots.';
  }

  // Honeypot: a real person never fills a hidden field.
  if (String(body.website ?? '').trim()) {
    errors.website = 'Submission rejected.';
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: { name, phone, email: email || undefined, complaint, service: service || undefined, date, time },
  };
}

/** Short, human-readable booking reference, e.g. 'DC-7F3K2Q'. */
export function makeReference() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no I/O/0/1
  let out = '';
  for (let i = 0; i < 6; i += 1) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `DC-${out}`;
}
