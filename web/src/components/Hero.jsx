import Link from 'next/link';
import Image from 'next/image';
import { clinic } from '@/content/clinic';
import './Hero.css';

const POINTS = [
  'Guided implant surgery planned on 3D CBCT',
  'Single-sitting root canals with rotary endodontics',
  'Digital smile design previewed before you commit',
];

export default function Hero() {
  return (
    <section className="dc-hero">
      <div className="dc-hero__bg" aria-hidden="true" />

      <div className="dc-container dc-hero__inner">
        <div className="dc-hero__copy">
          <span className="dc-pill dc-hero__badge">
            <ShieldIcon /> {clinic.accreditation}
          </span>

          <h1>
            Advanced dental care,<br />
            <em>delivered gently.</em>
          </h1>

          <p className="dc-lead">
            {clinic.legalName} brings implantology, orthodontics and cosmetic
            dentistry under one roof — with in-house 3D imaging, so your
            diagnosis and your plan happen in the same visit.
          </p>

          <ul className="dc-hero__points">
            {POINTS.map((point) => (
              <li key={point}>
                <CheckIcon />
                {point}
              </li>
            ))}
          </ul>

          <div className="dc-hero__actions">
            <Link href="/book" className="dc-btn dc-btn--primary">
              Book an Appointment
            </Link>
            <a href={`tel:${clinic.phone}`} className="dc-btn dc-btn--ghost">
              Call {clinic.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="dc-hero__media">
          <div className="dc-hero__frame">
            <Image
              src="/images/d4.webp"
              alt="A patient being treated in the D Cube Dental surgery"
              width={760}
              height={900}
              className="dc-hero__img"
              priority
              sizes="(max-width: 900px) 100vw, 44vw"
            />
          </div>

          <div className="dc-hero__chip dc-hero__chip--top">
            <strong>12+</strong>
            <span>specialist treatments</span>
          </div>

          <div className="dc-hero__chip dc-hero__chip--bottom">
            <span className="dc-hero__stars" aria-hidden="true">★★★★★</span>
            <strong>Rated by our patients</strong>
            <span>on Google Reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="var(--dc-bg-mint)" />
      <path d="M7.6 12.3l2.9 2.9 5.9-6" stroke="var(--dc-teal-dark)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.5l7.5 3v6c0 4.6-3.1 8.6-7.5 10-4.4-1.4-7.5-5.4-7.5-10v-6l7.5-3z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M8.8 12l2.3 2.3 4.1-4.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
