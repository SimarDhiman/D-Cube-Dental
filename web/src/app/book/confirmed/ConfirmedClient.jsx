'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { clinic } from '@/content/clinic';
import { formatDateLong, formatTime12, isDateString, isTimeString } from '@/lib/time';
import './confirmed.css';

const AUTO_REDIRECT_SECONDS = 8;

export default function ConfirmedClient() {
  const router = useRouter();
  const params = useSearchParams();

  const ref = params.get('ref') || '';
  const date = params.get('date') || '';
  const time = params.get('time') || '';
  const whatsAppSent = params.get('wa') === '1';

  // Valid only when it actually carries a booking — otherwise there is
  // nothing to confirm and we send the visitor straight to the booking page.
  const valid = /^DC-[A-Z2-9]{6}$/.test(ref) && isDateString(date) && isTimeString(time);

  const [secondsLeft, setSecondsLeft] = useState(AUTO_REDIRECT_SECONDS);

  useEffect(() => {
    if (!valid) {
      router.replace('/book');
    }
  }, [valid, router]);

  useEffect(() => {
    if (!valid) return undefined;
    if (secondsLeft <= 0) {
      router.push('/');
      return undefined;
    }
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [valid, secondsLeft, router]);

  if (!valid) return null;

  return (
    <section className="dc-section">
      <div className="dc-container dc-container--narrow">
        <div className="dc-confirmed" role="status">
          <div className="dc-confirmed__tick" aria-hidden="true">
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
              <path d="M5 12.6l4.4 4.4L19 7.4" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <span className="dc-eyebrow" style={{ justifyContent: 'center' }}>Request received</span>
          <h1>Appointment booked successfully</h1>

          <p className="dc-lead">
            Your reference is <strong>{ref}</strong>. We have you down for{' '}
            <strong>{formatDateLong(date)}</strong> at <strong>{formatTime12(time)}</strong>.
          </p>

          <p>
            {whatsAppSent
              ? 'A confirmation has been sent to your WhatsApp.'
              : `The clinic has your request and will call to confirm. If you do not hear from us, ring ${clinic.phoneDisplay}.`}
          </p>

          <p className="dc-confirmed__redirect">
            Taking you back to the homepage in {secondsLeft}s…
          </p>

          <div className="dc-confirmed__actions">
            <button type="button" className="dc-btn dc-btn--primary" onClick={() => router.push('/')}>
              Go to homepage now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
