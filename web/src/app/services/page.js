import PageHero from '@/components/PageHero';
import ServiceCard from '@/components/ServiceCard';
import CtaBand from '@/components/CtaBand';
import { services } from '@/content/services';

export const metadata = {
  title: 'Our Services',
  description:
    'Dental implants, root canals, clear aligners, smile makeovers, kids dentistry, full mouth rehabilitation and more — every treatment offered at D Cube Dental.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Every treatment we offer"
        description="Twelve specialist services, each delivered by the resident specialist for that field rather than referred out."
        crumbs={[{ label: 'Services' }]}
      />

      <section className="dc-section">
        <div className="dc-container">
          <div className="dc-grid dc-grid--3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure which one you need?"
        body="Describe the symptom rather than the treatment when you book. Working out which of these applies is our job, not yours."
      />
    </>
  );
}
