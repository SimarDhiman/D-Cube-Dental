import Link from 'next/link';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import DoctorCard from '@/components/DoctorCard';
import Faq from '@/components/Faq';
import { doctors } from '@/content/doctors';
import { clinic } from '@/content/clinic';
import '../home.css';

export const metadata = {
  title: 'About the Clinic',
  description:
    'D Cube Dental Smile & Implant Clinic — how we work, the technology we use, and the specialists who will treat you.',
};

const VALUES = [
  {
    title: 'Imaging before opinions',
    body: 'A CBCT or radiograph comes first. You see the same image we do, on the same screen, before any treatment is proposed.',
  },
  {
    title: 'The whole team in one building',
    body: 'An implant case that needs orthodontics, or a child who needs a specialist opinion, stays inside the same practice and the same notes.',
  },
  {
    title: 'Written plans, written costs',
    body: 'Every plan is issued in writing with the full cost. If something changes mid-treatment we stop and discuss it rather than adding it to the bill.',
  },
  {
    title: 'Treatment only where it helps',
    body: 'Watchful waiting is a legitimate plan. We would rather monitor a small lesion for a year than drill a tooth that did not need it.',
  },
];

const FAQS = [
  {
    q: 'Do I need a referral to be seen?',
    a: 'No. You can book directly for any service, including implants and orthodontics. We also accept referrals from other practices for CBCT imaging and specialist procedures.',
  },
  {
    q: 'How long is a first appointment?',
    a: 'Allow around 40 minutes. That covers a full examination, any radiographs needed, and a discussion of options before you commit to anything.',
  },
  {
    q: 'Do you see patients in pain the same day?',
    a: `We keep emergency slots free each day. Call ${clinic.phoneDisplay} early in the morning and we will fit you in wherever possible.`,
  },
  {
    q: 'Which payment methods do you take?',
    a: 'Cash, all major cards and UPI. For larger treatment plans we can stage payments across the phases of treatment — ask at the consultation.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our clinic"
        title="Advanced dentistry, delivered without the hard sell"
        description={`${clinic.legalName} brings implantology, orthodontics, endodontics and paediatric dentistry together under one roof, with 3D imaging on site so diagnosis and planning happen in the same visit.`}
        crumbs={[{ label: 'About' }]}
      />

      <section className="dc-section">
        <div className="dc-container dc-intro">
          <div className="dc-intro__media">
            <div className="dc-intro__stack">
              <div>
                <Image src="/images/d4.webp" alt="Inside the D Cube Dental surgery" width={420} height={700} sizes="(max-width: 900px) 50vw, 22vw" />
              </div>
              <div>
                <Image src="/images/d3.jpg" alt="3D imaging equipment" width={420} height={315} sizes="(max-width: 900px) 50vw, 22vw" />
              </div>
              <div>
                <Image src="/images/d7.jpeg" alt="Consultation in progress" width={420} height={315} sizes="(max-width: 900px) 50vw, 22vw" />
              </div>
            </div>
          </div>

          <div className="dc-prose">
            <span className="dc-eyebrow">Why we exist</span>
            <h2>Most people arrive here having been told something they did not understand</h2>
            <p>
              A quote for four crowns with no explanation of why. A tooth
              declared unsavable without a scan. An aligner plan sold before
              anyone looked at the bite. Those conversations are why this
              clinic works the way it does.
            </p>
            <p>
              Every case starts with imaging, and the images go on a screen you
              can see. If the answer is that nothing needs doing yet, that is
              what we will tell you — and we will put a review date in the diary
              instead of a treatment slot.
            </p>
            <p>
              <Link href="/doctors" className="dc-btn dc-btn--blue">Meet the team</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="dc-section dc-section--tint">
        <div className="dc-container">
          <div className="dc-head dc-head--center">
            <span className="dc-eyebrow">How we work</span>
            <h2>Four commitments we hold ourselves to</h2>
          </div>

          <div className="dc-grid dc-grid--2">
            {VALUES.map((v) => (
              <div className="dc-card" key={v.title} style={{ padding: '26px 28px' }}>
                <h3 style={{ fontSize: '1.16rem' }}>{v.title}</h3>
                <p style={{ margin: 0, fontSize: '0.95rem' }}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />

      <section className="dc-section">
        <div className="dc-container">
          <div className="dc-head dc-head--center">
            <span className="dc-eyebrow">The team</span>
            <h2>Four specialists, one set of notes</h2>
          </div>
          <div className="dc-grid dc-grid--4">
            {doctors.map((d) => (
              <DoctorCard key={d.slug} doctor={d} />
            ))}
          </div>
        </div>
      </section>

      <section className="dc-section dc-section--tint">
        <div className="dc-container dc-container--narrow">
          <Faq items={FAQS} title="Questions before your first visit" />
        </div>
      </section>
    </>
  );
}
