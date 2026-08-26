import PageHero from '@/components/PageHero';
import DoctorCard from '@/components/DoctorCard';
import CtaBand from '@/components/CtaBand';
import { doctors } from '@/content/doctors';

export const metadata = {
  title: 'Meet the Doctor',
  description:
    'Dr. Diksha — MDS Prosthodontist & Implantologist at D Cube Dental, with a fellowship in Facial Aesthetics & Cosmetology and 6+ years of experience.',
};

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our clinic"
        title="Meet the doctor"
        description="One dedicated specialist. Your case stays in trusted hands from start to finish, without you being referred across town."
        crumbs={[{ label: 'Meet the Doctor' }]}
      />

      <section className="dc-section">
        <div className="dc-container">
          <div className="dc-grid dc-grid--1" style={{ maxWidth: 560, margin: '0 auto' }}>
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
