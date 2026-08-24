import Link from 'next/link';
import { clinic } from '@/content/clinic';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="dc-section">
      <div
        className="dc-container dc-container--narrow"
        style={{ textAlign: 'center', paddingBlock: 'clamp(30px, 6vw, 70px)' }}
      >
        <span className="dc-eyebrow" style={{ justifyContent: 'center' }}>Error 404</span>
        <h1>We cannot find that page</h1>
        <p className="dc-lead">
          The link may be out of date. Everything we offer is listed under
          services, or you can go straight to booking.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 28 }}>
          <Link href="/" className="dc-btn dc-btn--ghost">Back to home</Link>
          <Link href="/services" className="dc-btn dc-btn--ghost">All services</Link>
          <Link href="/book" className="dc-btn dc-btn--primary">Book an appointment</Link>
        </div>

        <p style={{ marginTop: 26, color: 'var(--dc-muted)', fontSize: '0.9rem' }}>
          Or call the clinic on <a href={`tel:${clinic.phone}`}>{clinic.phoneDisplay}</a>.
        </p>
      </div>
    </section>
  );
}
