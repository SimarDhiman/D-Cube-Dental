import PageHero from '@/components/PageHero';
import { clinic, fullAddress } from '@/content/clinic';

export const metadata = {
  title: 'Privacy Policy',
  description: `How ${clinic.legalName} handles the personal information you submit through this website.`,
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        crumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="dc-section">
        <div className="dc-container dc-container--narrow dc-prose">
          <p className="dc-lead">
            <strong>Template — review with a legal adviser before going live.</strong>{' '}
            The clauses below describe what this website actually does with your
            data, but they are not a substitute for a policy written for your
            jurisdiction and your record-keeping obligations as a healthcare provider.
          </p>

          <h2>What we collect</h2>
          <p>
            When you submit the appointment form we collect your name, mobile
            number, optional email address, the treatment you selected and the
            description of your complaint, together with the date and time you
            requested. Our server also records the IP address of the request for
            the limited purpose of rate-limiting abuse.
          </p>

          <h2>Why we collect it</h2>
          <p>
            To contact you about the appointment you asked for, to confirm it on
            WhatsApp, and to prepare for your visit. Clinical notes created
            during treatment are held separately under our patient records
            policy and are not part of this website.
          </p>

          <h2>Who it is shared with</h2>
          <p>
            Booking details are emailed to the clinic and sent to you over
            WhatsApp through a messaging provider. We do not sell personal data
            and we do not share it for advertising.
          </p>

          <h2>How long we keep it</h2>
          <p>
            Website booking records are retained for as long as needed to
            administer your care and to meet the retention periods that apply to
            healthcare records in our jurisdiction.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask for a copy of the information we hold about you, ask us
            to correct it, or ask us to delete anything we are not legally
            required to keep. Write to{' '}
            <a href={`mailto:${clinic.email}`}>{clinic.email}</a> or to{' '}
            {fullAddress}.
          </p>

          <h2>Cookies</h2>
          <p>
            This site sets no advertising or tracking cookies. Fonts are served
            from the site&rsquo;s own domain rather than a third-party CDN.
          </p>
        </div>
      </section>
    </>
  );
}
