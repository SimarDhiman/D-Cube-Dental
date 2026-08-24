import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Faq from '@/components/Faq';
import { clinic, fullAddress, HOURS_SUMMARY } from '@/content/clinic';
import './contact.css';

export const metadata = {
  title: 'Contact Us',
  description: `Contact ${clinic.legalName} — address, phone, WhatsApp, email and opening hours, plus directions to the clinic.`,
};

const FAQS = [
  {
    q: 'How quickly will you reply to a booking request?',
    a: 'Within clinic hours, usually inside the hour. Requests submitted overnight are answered first thing the next working morning.',
  },
  {
    q: 'Is there parking?',
    a: 'Yes — street parking directly outside and a paid lot two minutes away. Tell reception if you need the accessible bay kept free.',
  },
  {
    q: 'What should I bring to my first visit?',
    a: 'Any previous radiographs or treatment records if you have them, a list of medications you take, and your insurance details if you plan to claim.',
  },
];

export default function ContactPage() {
  const waHref = `https://wa.me/${clinic.whatsapp}`;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        description="Call, message or send the booking form. Whichever you use, a person at the clinic reads it."
        crumbs={[{ label: 'Contact' }]}
      />

      <section className="dc-section">
        <div className="dc-container dc-contact">
          <div className="dc-contact__cards">
            <a className="dc-contact__card" href={`tel:${clinic.phone}`}>
              <span className="dc-contact__icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.2a2 2 0 012.1-.5c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <strong>Call the clinic</strong>
              <span>{clinic.phoneDisplay}</span>
            </a>

            <a className="dc-contact__card" href={waHref} target="_blank" rel="noopener noreferrer">
              <span className="dc-contact__icon dc-contact__icon--wa">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2a9.9 9.9 0 00-8.5 15l-1.3 4.8 4.9-1.3A9.9 9.9 0 1012.04 2zm0 1.8a8.1 8.1 0 116.9 12.4l-.3.5.7 2.6-2.7-.7-.5.3a8.1 8.1 0 01-4.1 1.1 8.1 8.1 0 010-16.2z" />
                </svg>
              </span>
              <strong>WhatsApp</strong>
              <span>Message us directly</span>
            </a>

            <a className="dc-contact__card" href={`mailto:${clinic.email}`}>
              <span className="dc-contact__icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
                  <path d="M3 6.5l9 6.5 9-6.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <strong>Email</strong>
              <span>{clinic.email}</span>
            </a>

            <a className="dc-contact__card" href={clinic.mapLinkUrl} target="_blank" rel="noopener noreferrer">
              <span className="dc-contact__icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 21s7-5.7 7-11a7 7 0 10-14 0c0 5.3 7 11 7 11z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
                  <circle cx="12" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.9" />
                </svg>
              </span>
              <strong>Visit</strong>
              <span>{fullAddress}</span>
            </a>
          </div>

          <div className="dc-contact__side">
            <div className="dc-contact__hours">
              <h3>Opening hours</h3>
              <ul>
                {HOURS_SUMMARY.map((h) => (
                  <li key={h.label}>
                    <span>{h.label}</span>
                    <span>{h.value}</span>
                  </li>
                ))}
              </ul>
              <p className="dc-contact__note">
                Emergency slots are held free each morning. If you are in pain,
                call early rather than booking online.
              </p>
              <Link href="/book" className="dc-btn dc-btn--primary dc-btn--block">
                Book an appointment
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="dc-section dc-section--tight" style={{ paddingTop: 0 }}>
        <div className="dc-container">
          <div className="dc-contact__map">
            <iframe
              src={clinic.mapEmbedUrl}
              title={`Map showing ${clinic.legalName}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="dc-section dc-section--tint">
        <div className="dc-container dc-container--narrow">
          <Faq items={FAQS} title="Before you get in touch" />
        </div>
      </section>
    </>
  );
}
