import Link from 'next/link';
import { clinic } from '@/content/clinic';
import './CtaBand.css';

export default function CtaBand({
  title = 'Ready to transform your smile?',
  body = 'Tell us what is bothering you and pick a time that suits. We will confirm on WhatsApp within the hour.',
}) {
  return (
    <section className="dc-ctaband">
      <div className="dc-container dc-ctaband__inner">
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <div className="dc-ctaband__actions">
          <Link href="/book" className="dc-btn dc-btn--primary">
            Request an Appointment
          </Link>
          <a href={`tel:${clinic.phone}`} className="dc-btn dc-btn--on-dark">
            {clinic.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
