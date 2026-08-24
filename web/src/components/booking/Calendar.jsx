'use client';

import { useMemo, useState } from 'react';
import { slotGridFor } from '@/lib/slots';
import { clinicToday, daysBetween } from '@/lib/time';
import { clinic } from '@/content/clinic';
import './Calendar.css';

const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const pad = (n) => String(n).padStart(2, '0');
const key = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;

/**
 * Month-grid date picker. Days the clinic is closed, days in the past and
 * days beyond the booking window are all disabled rather than hidden, so the
 * pattern of opening hours is visible at a glance.
 */
export default function Calendar({ value, onChange, id }) {
  const today = useMemo(() => clinicToday(), []);
  const [cursor, setCursor] = useState(() => {
    const base = value || today;
    return { year: Number(base.slice(0, 4)), month: Number(base.slice(5, 7)) - 1 };
  });

  const grid = useMemo(() => buildMonth(cursor.year, cursor.month), [cursor]);

  const monthLabel = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    month: 'long',
    year: 'numeric',
  }).format(new Date(Date.UTC(cursor.year, cursor.month, 1)));

  const shift = (delta) =>
    setCursor(({ year, month }) => {
      const next = month + delta;
      return {
        year: year + Math.floor(next / 12),
        month: ((next % 12) + 12) % 12,
      };
    });

  // Disable the arrows once they would leave the bookable window entirely.
  const firstOfMonth = key(cursor.year, cursor.month, 1);
  const lastOfMonth = key(cursor.year, cursor.month, daysInMonth(cursor.year, cursor.month));
  const canGoBack = daysBetween(today, lastOfMonth) > 0;
  const canGoForward = daysBetween(today, firstOfMonth) < clinic.maxAdvanceDays;

  return (
    <div className="dc-cal" id={id}>
      <div className="dc-cal__head">
        <button type="button" onClick={() => shift(-1)} disabled={!canGoBack} aria-label="Previous month">
          ‹
        </button>
        <strong aria-live="polite">{monthLabel}</strong>
        <button type="button" onClick={() => shift(1)} disabled={!canGoForward} aria-label="Next month">
          ›
        </button>
      </div>

      <div className="dc-cal__weekdays" aria-hidden="true">
        {WEEKDAY_LABELS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      <div className="dc-cal__grid" role="grid" aria-label="Choose an appointment date">
        {grid.map((cell, i) => {
          if (!cell) return <span key={`pad-${i}`} className="dc-cal__pad" />;

          const delta = daysBetween(today, cell);
          const isClosed = slotGridFor(cell).length === 0;
          const outOfRange = delta < 0 || delta > clinic.maxAdvanceDays;
          const disabled = isClosed || outOfRange;
          const selected = value === cell;

          const classes = ['dc-cal__day'];
          if (selected) classes.push('is-selected');
          if (cell === today) classes.push('is-today');
          if (isClosed && !outOfRange) classes.push('is-closed');

          return (
            <button
              key={cell}
              type="button"
              role="gridcell"
              className={classes.join(' ')}
              disabled={disabled}
              aria-pressed={selected}
              aria-label={
                disabled
                  ? `${cell}${isClosed ? ' — clinic closed' : ' — unavailable'}`
                  : cell
              }
              title={isClosed && !outOfRange ? 'Clinic closed' : undefined}
              onClick={() => onChange(cell)}
            >
              {Number(cell.slice(8))}
            </button>
          );
        })}
      </div>

      <p className="dc-cal__legend">
        <span className="dc-cal__key dc-cal__key--closed" aria-hidden="true" /> Clinic closed
        <span className="dc-cal__key dc-cal__key--today" aria-hidden="true" /> Today
      </p>
    </div>
  );
}

function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
}

/** Month laid out Monday-first, padded with nulls to fill the leading week. */
function buildMonth(year, month) {
  const total = daysInMonth(year, month);
  const jsDay = new Date(Date.UTC(year, month, 1)).getUTCDay(); // 0 = Sunday
  const lead = (jsDay + 6) % 7; // shift so Monday = 0

  const cells = Array.from({ length: lead }, () => null);
  for (let d = 1; d <= total; d += 1) cells.push(key(year, month, d));
  return cells;
}
