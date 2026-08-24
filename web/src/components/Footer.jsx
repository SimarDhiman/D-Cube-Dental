import Link from 'next/link';
import { clinic, fullAddress, HOURS_SUMMARY } from '@/content/clinic';
import { services } from '@/content/services';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="dc-footer">
      <div className="dc-container dc-footer__grid">
        <div className="dc-footer__col dc-footer__col--brand">
          <span className="dc-footer__brand">D Cube</span>
          <p className="dc-footer__tag">{clinic.legalName}</p>
          <p className="dc-footer__blurb">{clinic.strapline}</p>

          <div className="dc-footer__social" aria-label="Social media">
            <a href={clinic.social.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1z" />
              </svg>
            </a>
            <a href={clinic.social.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
              </svg>
            </a>
            <a href={clinic.social.youtube} aria-label="YouTube" target="_blank" rel="noopener noreferrer">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M22 12s0-3.3-.4-4.9a2.6 2.6 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.3a2.6 2.6 0 00-1.8 1.8C2 8.7 2 12 2 12s0 3.3.4 4.9c.2.9.9 1.6 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.3a2.6 2.6 0 001.8-1.8C22 15.3 22 12 22 12zM10 15.2V8.8l5.3 3.2L10 15.2z" />
              </svg>
            </a>
          </div>
        </div>

        <nav className="dc-footer__col" aria-label="Treatments">
          <h4>Treatments</h4>
          <ul>
            {services.slice(0, 7).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="dc-footer__more">
                All services →
              </Link>
            </li>
          </ul>
        </nav>

        <nav className="dc-footer__col" aria-label="Clinic">
          <h4>Clinic</h4>
          <ul>
            <li><Link href="/about">About D Cube</Link></li>
            <li><Link href="/doctors">Meet the Doctors</Link></li>
            <li><Link href="/gallery">Smile Gallery</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/book">Book an Appointment</Link></li>
          </ul>
        </nav>

        <div className="dc-footer__col">
          <h4>Visit Us</h4>
          <address className="dc-footer__address">
            {fullAddress}
          </address>
          <ul className="dc-footer__contact">
            <li><a href={`tel:${clinic.phone}`}>{clinic.phoneDisplay}</a></li>
            <li><a href={`mailto:${clinic.email}`}>{clinic.email}</a></li>
            <li>
              <a href={clinic.mapLinkUrl} target="_blank" rel="noopener noreferrer">
                Get directions →
              </a>
            </li>
          </ul>

          <h4 className="dc-footer__hours-head">Opening Hours</h4>
          <ul className="dc-footer__hours">
            {HOURS_SUMMARY.map((h) => (
              <li key={h.label}>
                <span>{h.label}</span>
                <span>{h.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="dc-footer__bottom">
        <div className="dc-container dc-footer__bottom-inner">
          <p>© {year} {clinic.legalName}. All rights reserved.</p>
          <p className="dc-footer__legal">
            <Link href="/privacy">Privacy Policy</Link>
            <span aria-hidden="true">·</span>
            <Link href="/terms">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
