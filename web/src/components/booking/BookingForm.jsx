'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Calendar from './Calendar';
import { services } from '@/content/services';
import { clinic } from '@/content/clinic';
import { formatDateLong, formatTime12 } from '@/lib/time';
import './BookingForm.css';

const EMPTY = {
  name: '',
  phone: '',
  email: '',
  service: '',
  complaint: '',
  date: '',
  time: '',
  website: '', // honeypot
};

export default function BookingForm({ presetService = '' }) {
  const router = useRouter();
  const [form, setForm] = useState({ ...EMPTY, service: presetService });
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState(null); // { tone, text }
  const [submitting, setSubmitting] = useState(false);

  const [slots, setSlots] = useState([]);
  const [slotState, setSlotState] = useState('idle'); // idle | loading | ready | error
  const [dayNote, setDayNote] = useState(null);

  const set = (field) => (e) => {
    const { value } = e.target;
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const loadSlots = useCallback(async (date) => {
    if (!date) return;
    setSlotState('loading');
    setDayNote(null);
    try {
      const res = await fetch(`/api/availability?date=${encodeURIComponent(date)}`, {
        cache: 'no-store',
      });
      const data = await res.json();
      setSlots(data.slots || []);
      setDayNote(data.reason || null);
      setSlotState('ready');
    } catch {
      setSlots([]);
      setSlotState('error');
    }
  }, []);

  useEffect(() => {
    if (form.date) loadSlots(form.date);
  }, [form.date, loadSlots]);

  const chooseDate = (date) => {
    setForm((f) => ({ ...f, date, time: '' })); // a new day invalidates the time
    setErrors((prev) => ({ ...prev, date: undefined, time: undefined }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setBanner(null);
    setSubmitting(true); // stays disabled through success — only error paths re-enable it

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        // Clear the form now rather than leaving stale details behind for
        // when/if the user navigates back to this page.
        setForm({ ...EMPTY });
        setErrors({});

        const params = new URLSearchParams({
          ref: data.reference,
          date: data.date,
          time: data.time,
          wa: data.whatsAppSent ? '1' : '0',
        });
        router.push(`/book/confirmed?${params.toString()}`);
        return; // leave submitting=true — this page is on its way out
      }

      setErrors(data.errors || {});
      setBanner({ tone: 'error', text: data.message || 'Something went wrong. Please try again.' });
      setSubmitting(false);

      // The slot list is stale if the server rejected on a clash.
      if (data.refresh && form.date) loadSlots(form.date);

      const firstBadField = Object.keys(data.errors || {})[0];
      if (firstBadField) {
        document.getElementById(`bk-${firstBadField}`)?.focus?.();
      }
    } catch {
      setBanner({
        tone: 'error',
        text: `We could not reach the booking system. Please call us on ${clinic.phoneDisplay}.`,
      });
      setSubmitting(false);
    }
  }

  const availableCount = slots.filter((s) => s.status === 'available').length;

  return (
    <form className="dc-book" onSubmit={handleSubmit} noValidate>
      {banner && (
        <p className={`dc-book__banner dc-book__banner--${banner.tone}`} role="alert">
          {banner.text}
        </p>
      )}

      <div className="dc-book__cols">
        {/* ---------- step 1: who you are ---------- */}
        <section className="dc-book__panel">
          <header className="dc-book__step">
            <span>1</span>
            <div>
              <h2>Your details</h2>
              <p>We only ask for what we need to confirm the appointment.</p>
            </div>
          </header>

          <Field id="bk-name" label="Full name" error={errors.name} required>
            <input
              id="bk-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Priya Sharma"
              value={form.name}
              onChange={set('name')}
              aria-invalid={Boolean(errors.name)}
            />
          </Field>

          <Field
            id="bk-phone"
            label="Mobile number"
            hint="We send your confirmation here on WhatsApp."
            error={errors.phone}
            required
          >
            <input
              id="bk-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="98765 43210"
              value={form.phone}
              onChange={set('phone')}
              aria-invalid={Boolean(errors.phone)}
            />
          </Field>

          <Field id="bk-email" label="Email" hint="Optional" error={errors.email}>
            <input
              id="bk-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={set('email')}
              aria-invalid={Boolean(errors.email)}
            />
          </Field>

          <Field id="bk-service" label="Treatment" hint="Optional" error={errors.service}>
            <select id="bk-service" name="service" value={form.service} onChange={set('service')}>
              <option value="">Not sure — please advise</option>
              {services.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </Field>

          <Field
            id="bk-complaint"
            label="What is troubling you?"
            hint="A sentence or two is plenty."
            error={errors.complaint}
            required
          >
            <textarea
              id="bk-complaint"
              name="complaint"
              rows={4}
              placeholder="e.g. Sharp pain in a lower back tooth when I drink anything cold, started four days ago."
              value={form.complaint}
              onChange={set('complaint')}
              aria-invalid={Boolean(errors.complaint)}
            />
          </Field>

          {/* Honeypot — hidden from people, irresistible to bots. */}
          <div className="dc-book__hp" aria-hidden="true">
            <label htmlFor="bk-website">Do not fill this in</label>
            <input
              id="bk-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={set('website')}
            />
          </div>
        </section>

        {/* ---------- steps 2 & 3: when ---------- */}
        <section className="dc-book__panel">
          <header className="dc-book__step">
            <span>2</span>
            <div>
              <h2>Pick a date</h2>
              <p>Closed days are struck through and cannot be selected.</p>
            </div>
          </header>

          <Calendar id="bk-date" value={form.date} onChange={chooseDate} />
          {errors.date && <p className="dc-book__error" role="alert">{errors.date}</p>}

          <header className="dc-book__step dc-book__step--spaced">
            <span>3</span>
            <div>
              <h2>Choose a time</h2>
              <p>
                {form.date
                  ? `${availableCount} slot${availableCount === 1 ? '' : 's'} open on ${formatDateLong(form.date)}.`
                  : 'Select a date first and the day’s slots will appear here.'}
              </p>
            </div>
          </header>

          <SlotPicker
            state={slotState}
            slots={slots}
            note={dayNote}
            selected={form.time}
            onSelect={(time) => {
              setForm((f) => ({ ...f, time }));
              setErrors((prev) => ({ ...prev, time: undefined }));
            }}
            hasDate={Boolean(form.date)}
          />
          {errors.time && <p className="dc-book__error" role="alert">{errors.time}</p>}
        </section>
      </div>

      <footer className="dc-book__foot">
        <div className="dc-book__summary">
          {form.date && form.time ? (
            <>
              <strong>{formatDateLong(form.date)}</strong>
              <span>at {formatTime12(form.time)}</span>
            </>
          ) : (
            <span className="dc-book__summary-empty">No date and time chosen yet</span>
          )}
        </div>

        <button
          type="submit"
          className="dc-btn dc-btn--primary"
          disabled={submitting || !form.date || !form.time}
        >
          {submitting ? 'Sending…' : 'Request Appointment'}
        </button>
      </footer>

      <p className="dc-book__smallprint">
        Submitting sends your details to the clinic and a confirmation to your
        WhatsApp. This is a request — we will call if the slot needs to move.
        For a dental emergency, please phone{' '}
        <a href={`tel:${clinic.phone}`}>{clinic.phoneDisplay}</a> instead.
      </p>
    </form>
  );
}

/* ---------------------------------------------------------------- */

function Field({ id, label, hint, error, required, children }) {
  return (
    <div className={`dc-field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {required && <abbr title="required">*</abbr>}
        {hint && <span className="dc-field__hint">{hint}</span>}
      </label>
      {children}
      {error && <p className="dc-field__error" role="alert">{error}</p>}
    </div>
  );
}

function SlotPicker({ state, slots, note, selected, onSelect, hasDate }) {
  if (!hasDate) {
    return <p className="dc-slots__empty">Choose a date above to see available times.</p>;
  }
  if (state === 'loading') {
    return (
      <div className="dc-slots dc-slots--skeleton" aria-busy="true" aria-label="Loading times">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} />
        ))}
      </div>
    );
  }
  if (state === 'error') {
    return <p className="dc-slots__empty dc-slots__empty--bad">We could not load times for that day. Please try again.</p>;
  }
  if (note) return <p className="dc-slots__empty dc-slots__empty--bad">{note}</p>;
  if (slots.length === 0) {
    return <p className="dc-slots__empty">No appointment slots on this day.</p>;
  }

  return (
    <>
      <div className="dc-slots" role="group" aria-label="Available appointment times">
        {slots.map((slot) => {
          const open = slot.status === 'available';
          const isSelected = selected === slot.time;
          return (
            <button
              key={slot.time}
              type="button"
              className={`dc-slot${open ? ' is-open' : ' is-taken'}${isSelected ? ' is-selected' : ''}`}
              disabled={!open}
              aria-pressed={isSelected}
              title={open ? 'Available' : slot.reason || 'Unavailable'}
              onClick={() => onSelect(slot.time)}
            >
              <span className="dc-slot__time">{formatTime12(slot.time)}</span>
              {!open && <span className="dc-slot__reason">{slot.reason}</span>}
            </button>
          );
        })}
      </div>

      <p className="dc-slots__legend">
        <span className="dc-slots__key dc-slots__key--open" aria-hidden="true" /> Available
        <span className="dc-slots__key dc-slots__key--taken" aria-hidden="true" /> Unavailable
      </p>
    </>
  );
}

