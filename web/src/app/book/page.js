import PageHero from '@/components/PageHero';
import BookingForm from '@/components/booking/BookingForm';
import { clinic, HOURS_SUMMARY, fullAddress } from '@/content/clinic';
import { services } from '@/content/services';
import './book.css';

export const metadata = {
  title: 'Book an Appointment',
  description:
    'Request a dental appointment at D Cube Dental. Pick a date, choose from the live time slots, and get your confirmation on WhatsApp.',
};

const REASSURANCE = [
  {
    title: 'Confirmed on WhatsApp',
    body: 'Your booking reference and time arrive on your phone as soon as the request goes through.',
  },
  {
    title: 'Live availability',
    body: 'Slots shown in green are genuinely open. Red slots are already taken or inside our notice period.',
  },
  {
    title: 'No payment now',
    body: 'Nothing is charged to book. Costs are agreed in writing after your examination.',
  },
];

export default async function BookPage({ searchParams }) {
  const params = await searchParams;
  const requested = typeof params?.service === 'string' ? params.service : '';
  // Only trust a service name that actually exists in our catalogue.
  const presetService = services.some((s) => s.title === requested) ? requested : '';

  return (
    <>
      <PageHero
        eyebrow="Appointments"
        title="Book an appointment"
        description={`Tell us what is troubling you and pick a slot. For a dental emergency, call ${clinic.phoneDisplay} — we hold slots free each day.`}
        crumbs={[{ label: 'Book an Appointment' }]}
      />

      <section className="dc-section dc-section--tint">
        <div className="dc-container">
          <ul className="dc-reassure">
            {REASSURANCE.map((r) => (
              <li key={r.title}>
                <strong>{r.title}</strong>
                <span>{r.body}</span>
              </li>
            ))}
          </ul>

          <BookingForm presetService={presetService} />
        </div>
      </section>

      <section className="dc-section dc-section--tight">
        <div className="dc-container">
          <div className="dc-bookinfo">
            <div>
              <h3>Opening hours</h3>
              <ul>
                {HOURS_SUMMARY.map((h) => (
                  <li key={h.label}>
                    <span>{h.label}</span>
                    <span>{h.value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Prefer to talk?</h3>
              <p>
                Call <a href={`tel:${clinic.phone}`}>{clinic.phoneDisplay}</a> or
                message us on WhatsApp and reception will book you in directly.
              </p>
              <p>
                <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
              </p>
            </div>
            <div>
              <h3>Where to come</h3>
              <p>{fullAddress}</p>
              <p>
                <a href={clinic.mapLinkUrl} target="_blank" rel="noopener noreferrer">
                  Open in Google Maps →
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
