import PageHero from '@/components/PageHero';
import { clinic } from '@/content/clinic';

export const metadata = {
  title: 'Terms of Use',
  description: `Terms governing the use of the ${clinic.legalName} website and its appointment booking form.`,
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of use" crumbs={[{ label: 'Terms' }]} />

      <section className="dc-section">
        <div className="dc-container dc-container--narrow dc-prose">
          <p className="dc-lead">
            <strong>Template — review with a legal adviser before going live.</strong>
          </p>

          <h2>Nothing here is medical advice</h2>
          <p>
            The treatment pages and blog articles on this site are general
            information. They are not a diagnosis and cannot replace an
            examination. Never delay seeking care because of something you read
            here.
          </p>

          <h2>Appointment requests</h2>
          <p>
            Submitting the booking form creates a <em>request</em>, not a
            confirmed reservation. The clinic will confirm your slot by WhatsApp
            or phone. We may need to move a time where an emergency case takes
            priority, and we will always tell you if that happens.
          </p>

          <h2>Results shown on this site</h2>
          <p>
            Photographs in the smile gallery are of real patients, published
            with consent. Individual outcomes vary with the starting condition
            and with aftercare. Nothing shown is a guarantee of a particular
            result.
          </p>

          <h2>Emergencies</h2>
          <p>
            Do not use this website to report a dental emergency. Call{' '}
            <a href={`tel:${clinic.phone}`}>{clinic.phoneDisplay}</a>, or attend
            your nearest emergency department for facial swelling that affects
            breathing or swallowing.
          </p>

          <h2>Changes</h2>
          <p>
            We may update these terms as the site changes. The version published
            here is the one that applies.
          </p>
        </div>
      </section>
    </>
  );
}
