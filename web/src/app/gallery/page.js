import PageHero from '@/components/PageHero';
import Gallery from '@/components/Gallery';
import CtaBand from '@/components/CtaBand';

export const metadata = {
  title: 'Smile Gallery',
  description:
    'Before-and-after results from D Cube Dental — implants, veneers, aligners, whitening and full mouth rehabilitation, photographed in the clinic.',
};

// PLACEHOLDER — swap for real, consented before/after photography.
const ITEMS = [
  { src: '/images/d1.jpg', alt: 'Single implant crown result', caption: 'Single implant crown' },
  { src: '/images/d4.webp', alt: 'Porcelain veneer smile makeover', caption: 'Porcelain veneers' },
  { src: '/images/d7.jpeg', alt: 'Alignment corrected with clear aligners', caption: 'Clear aligners' },
  { src: '/images/d2.jpeg', alt: 'Root canal treated tooth restored with a crown', caption: 'Root canal & crown' },
  { src: '/images/d5.jpeg', alt: 'Paediatric preventive treatment', caption: 'Kids dentistry' },
  { src: '/images/d8.jpeg', alt: 'Professional cleaning and whitening result', caption: 'Whitening' },
  { src: '/images/d6.webp', alt: 'Full mouth rehabilitation case', caption: 'Full mouth rehab' },
  { src: '/images/d3.jpg', alt: 'Bridge replacing missing teeth', caption: 'Implant bridge' },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Success stories"
        title="Our smile gallery"
        description="Work from our own chairs, photographed in the clinic under consistent lighting and published only with the patient's written consent."
        crumbs={[{ label: 'Smile Gallery' }]}
      />

      <section className="dc-section">
        <div className="dc-container">
          <Gallery items={ITEMS} />

          <p style={{ marginTop: 32, fontSize: '0.85rem', color: 'var(--dc-muted)', maxWidth: '70ch' }}>
            Individual results vary with the starting condition, bone quality
            and how well the result is maintained afterwards. Nothing here is a
            guarantee of a particular outcome in your own case.
          </p>
        </div>
      </section>

      <CtaBand
        title="Want to know what is achievable in your case?"
        body="Bring your questions to a consultation. We will show you a digital simulation of the likely result before you commit to anything."
      />
    </>
  );
}
