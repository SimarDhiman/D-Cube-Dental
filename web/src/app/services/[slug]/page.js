import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import ServiceCard from '@/components/ServiceCard';
import { getService, services } from '@/content/services';
import { clinic } from '@/content/clinic';
import './service.css';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: 'Service not found' };

  return {
    title: service.title,
    description: `${service.short} ${service.intro.slice(0, 110)}…`,
    openGraph: { title: `${service.title} | ${clinic.name}`, description: service.short },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  const faqJsonLd = service.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }
    : null;

  return (
    <>
      {faqJsonLd && (
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <PageHero
        eyebrow="Treatment"
        title={service.title}
        description={service.short}
        crumbs={[{ label: 'Services', href: '/services' }, { label: service.title }]}
      />

      <section className="dc-section">
        <div className="dc-container dc-svcpage">
          <article className="dc-prose">
            <div className="dc-svcpage__hero">
              <Image
                src={service.image}
                alt={service.title}
                width={900}
                height={520}
                priority
                sizes="(max-width: 980px) 100vw, 62vw"
              />
            </div>

            <p className="dc-lead">{service.intro}</p>

            <h2>Why patients choose it</h2>
            <ul>
              {service.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <h2>What treatment involves</h2>
            <ol className="dc-steps">
              {service.steps.map((step, i) => (
                <li key={step.title}>
                  <span className="dc-steps__num">{i + 1}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            {service.faqs?.length > 0 && (
              <div style={{ marginTop: '2.6em' }}>
                <Faq items={service.faqs} title={`${service.title} — common questions`} />
              </div>
            )}
          </article>

          <aside className="dc-svcpage__aside">
            <div className="dc-svcaside">
              <h3>At a glance</h3>
              <dl>
                <div>
                  <dt>Treatment</dt>
                  <dd>{service.title}</dd>
                </div>
                <div>
                  <dt>Typical duration</dt>
                  <dd>{service.duration}</dd>
                </div>
                <div>
                  <dt>Consultation</dt>
                  <dd>Assessment and imaging on the first visit</dd>
                </div>
              </dl>

              <Link
                href={`/book?service=${encodeURIComponent(service.title)}`}
                className="dc-btn dc-btn--primary dc-btn--block"
              >
                Book this treatment
              </Link>
              <a href={`tel:${clinic.phone}`} className="dc-btn dc-btn--ghost dc-btn--block" style={{ marginTop: 10 }}>
                Ask a question
              </a>
            </div>

            <nav className="dc-svcaside dc-svcaside--list" aria-label="Other treatments">
              <h3>Other treatments</h3>
              <ul>
                {services
                  .filter((s) => s.slug !== service.slug)
                  .map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`}>{s.title}</Link>
                    </li>
                  ))}
              </ul>
            </nav>
          </aside>
        </div>
      </section>

      <CtaBand title={`Considering ${service.title.toLowerCase()}?`} />

      <section className="dc-section">
        <div className="dc-container">
          <div className="dc-head dc-head--center">
            <span className="dc-eyebrow">Related treatments</span>
            <h2>You may also want to read about</h2>
          </div>
          <div className="dc-grid dc-grid--3">
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
