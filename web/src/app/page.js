import Link from 'next/link';
import Image from 'next/image';
import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import DoctorCard from '@/components/DoctorCard';
import Testimonials from '@/components/Testimonials';
import Gallery from '@/components/Gallery';
import CtaBand from '@/components/CtaBand';
import { featuredServices } from '@/content/services';
import { doctors } from '@/content/doctors';
import { posts } from '@/content/posts';
import { clinic, fullAddress, HOURS_SUMMARY } from '@/content/clinic';
import './home.css';

const TRUST = [
  { value: '12+', label: 'Specialist treatments' },
  { value: '6+', label: 'Years of experience' },
  { value: 'X-Ray', label: 'Digital imaging in-house' },
  { value: '7 days', label: 'Open every week' },
];

const PILLARS = [
  {
    title: 'Diagnosis before treatment',
    body: 'Nothing is recommended until a scan or radiograph shows why it is needed. You see the same images we do.',
  },
  {
    title: 'One doctor, one relationship',
    body: 'Dr. Diksha handles your case from consultation to completion. No being passed between different dentists mid-treatment.',
  },
  {
    title: 'Costs agreed in writing',
    body: 'A written plan with the full cost before anything starts. No surprises added at the chair.',
  },
];

const GALLERY_ITEMS = [
  { src: '/images/d1.jpg', alt: 'Implant-supported crown result', caption: 'Single implant crown' },
  { src: '/images/d5.jpeg', alt: 'Smile after veneer treatment', caption: 'Porcelain veneers' },
  { src: '/images/d7.jpeg', alt: 'Orthodontic result after aligner therapy', caption: 'Clear aligners' },
  { src: '/images/d2.jpeg', alt: 'Restored posterior tooth', caption: 'Root canal & crown' },
  { src: '/images/d8.jpeg', alt: 'Child patient after preventive treatment', caption: 'Kids dentistry' },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="dc-trust">
        <div className="dc-container">
          <div className="dc-trust__grid">
            {TRUST.map((t) => (
              <div className="dc-trust__item" key={t.label}>
                <strong>{t.value}</strong>
                <span>{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- about intro ---------- */}
      <section className="dc-section">
        <div className="dc-container dc-intro">
          <div className="dc-intro__media">
            <div className="dc-intro__stack">
              <div>
                <Image src="/images/d2.jpeg" alt="The D Cube Dental treatment room" width={420} height={700} sizes="(max-width: 900px) 50vw, 22vw" />
              </div>
              <div>
                <Image src="/images/d6.webp" alt="Digital scanning equipment" width={420} height={315} sizes="(max-width: 900px) 50vw, 22vw" />
              </div>
              <div>
                <Image src="/images/d8.jpeg" alt="A patient at reception" width={420} height={315} sizes="(max-width: 900px) 50vw, 22vw" />
              </div>
            </div>
            <div className="dc-intro__badge">
              <strong>7 days</strong>
              <span>OPEN A WEEK</span>
            </div>
          </div>

          <div>
            <span className="dc-eyebrow">About the clinic</span>
            <h2>Leading with technology, judged on how gently we use it</h2>
            <p className="dc-lead">
              {clinic.legalName} was built around one idea: a patient should
              understand what is wrong before anyone suggests fixing it. That
              means imaging first, an honest explanation second, and treatment
              only where it genuinely helps.
            </p>

            <ul className="dc-intro__list">
              {PILLARS.map((p) => (
                <li key={p.title}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M7.8 12.2l2.8 2.8 5.6-5.9" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div>
                    <strong>{p.title}</strong>
                    <p>{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Link href="/about" className="dc-btn dc-btn--blue">
              More about D Cube
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- services ---------- */}
      <section className="dc-section dc-section--tint" id="services">
        <div className="dc-container">
          <div className="dc-head dc-head--center">
            <span className="dc-eyebrow">Our expertise</span>
            <h2>Treatments we are known for</h2>
            <p>
              Twelve specialist services under one roof. These are the ones
              patients most often come to us for.
            </p>
          </div>

          <div className="dc-grid dc-grid--3">
            {featuredServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <p style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/services" className="dc-btn dc-btn--ghost">
              View all services
            </Link>
          </p>
        </div>
      </section>

      <CtaBand />

      {/* ---------- doctors ---------- */}
      <section className="dc-section">
        <div className="dc-container">
          <div className="dc-head dc-head--center">
            <span className="dc-eyebrow">Meet the doctor</span>
            <h2>The person who will actually treat you</h2>
            <p>One dedicated specialist — your case stays in trusted hands from start to finish.</p>
          </div>

          <div className="dc-grid dc-grid--1" style={{ maxWidth: 480, margin: '0 auto' }}>
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.slug} doctor={doctor} detailed />
            ))}
          </div>

          <p style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/doctors" className="dc-btn dc-btn--ghost">
              Read full profile
            </Link>
          </p>
        </div>
      </section>

      <Testimonials />

      {/* ---------- gallery ---------- */}
      <section className="dc-section">
        <div className="dc-container">
          <div className="dc-head dc-head--center">
            <span className="dc-eyebrow">Our smile gallery</span>
            <h2>Work from our chairs</h2>
            <p>Results photographed in the clinic and published with patient consent.</p>
          </div>

          <Gallery items={GALLERY_ITEMS} />

          <p style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/gallery" className="dc-btn dc-btn--ghost">
              See the full gallery
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- blog ---------- */}
      <section className="dc-section dc-section--tint">
        <div className="dc-container">
          <div className="dc-head dc-head--center">
            <span className="dc-eyebrow">From the blog</span>
            <h2>Straight answers to the questions we get asked</h2>
          </div>

          <div className="dc-posts">
            {posts.map((post) => (
              <article className="dc-post" key={post.slug}>
                <div className="dc-post__media">
                  <Image src={post.image} alt="" width={560} height={315} sizes="(max-width: 700px) 100vw, 33vw" />
                </div>
                <div className="dc-post__body">
                  <div className="dc-post__meta">
                    <time dateTime={post.date}>
                      {new Intl.DateTimeFormat('en-GB', {
                        timeZone: 'UTC',
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      }).format(new Date(`${post.date}T12:00:00Z`))}
                    </time>
                    <span>·</span>
                    <span>{post.readingMinutes} min read</span>
                  </div>
                  <h3>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="dc-post__read">
                    Read article →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/blog" className="dc-btn dc-btn--ghost">
              View more blogs
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- visit us ---------- */}
      <section className="dc-section">
        <div className="dc-container dc-visit">
          <div>
            <span className="dc-eyebrow">Visit us</span>
            <h2>Finding the clinic</h2>

            <ul className="dc-visit__rows">
              <li>
                <PinIcon />
                <div>
                  <strong>Address</strong>
                  <span>{fullAddress}</span>
                </div>
              </li>
              <li>
                <PhoneIcon />
                <div>
                  <strong>Phone</strong>
                  <a href={`tel:${clinic.phone}`}>{clinic.phoneDisplay}</a>
                </div>
              </li>
              <li>
                <ClockIcon />
                <div>
                  <strong>Opening hours</strong>
                  {HOURS_SUMMARY.map((h) => (
                    <span key={h.label} style={{ display: 'block', fontWeight: 500, fontSize: '0.95rem' }}>
                      {h.label}: {h.value}
                    </span>
                  ))}
                </div>
              </li>
            </ul>

            <Link href="/book" className="dc-btn dc-btn--primary">
              Book an Appointment
            </Link>
          </div>

          <div className="dc-visit__map">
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
    </>
  );
}

function PinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21s7-5.7 7-11a7 7 0 10-14 0c0 5.3 7 11 7 11z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.9" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.2a2 2 0 012.1-.5c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.9" />
      <path d="M12 7v5.3l3.4 2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
