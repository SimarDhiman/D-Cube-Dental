import PageHero from '@/components/PageHero';
import DoctorCard from '@/components/DoctorCard';
import CtaBand from '@/components/CtaBand';
import { doctors } from '@/content/doctors';

export const metadata = {
  title: 'Meet the Doctors',
  description:
    'The specialists at D Cube Dental — implantology, orthodontics, endodontics and paediatric dentistry, all resident in the practice.',
};

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our clinic"
        title="Meet the doctors"
        description="Four resident specialists. Complex cases move between them inside the same practice, on the same set of notes, without you being referred across town."
        crumbs={[{ label: 'Meet the Doctors' }]}
      />

      <section className="dc-section">
        <div className="dc-container">
          <div className="dc-grid dc-grid--2">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.slug} doctor={doctor} detailed />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure who you need to see?"
        body="Describe the problem when you book and we will put you with the right specialist first time."
      />
    </>
  );
}
