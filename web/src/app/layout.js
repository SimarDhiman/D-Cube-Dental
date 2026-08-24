import { Inter, Fraunces } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import { clinic, fullAddress } from '@/content/clinic';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--dc-font-sans',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  weight: ['500', '600', '700'],
  variable: '--dc-font-serif',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://dcubedental.com';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${clinic.legalName} | Dental Implants, Aligners & Smile Design`,
    template: `%s | ${clinic.name}`,
  },
  description:
    'D Cube Dental Smile & Implant Clinic — guided dental implants, clear aligners, single-sitting root canals, smile makeovers and gentle kids dentistry, with 3D CBCT imaging in-house.',
  keywords: [
    'dental clinic',
    'dental implants',
    'clear aligners',
    'root canal',
    'smile makeover',
    'kids dentist',
    clinic.address.city,
  ],
  openGraph: {
    type: 'website',
    siteName: clinic.legalName,
    title: `${clinic.legalName} — Advanced Dental Care`,
    description: clinic.strapline,
    url: SITE_URL,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: '#0a2a43',
  width: 'device-width',
  initialScale: 1,
};

/** schema.org Dentist markup — this is what drives the local-search panel. */
function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: clinic.legalName,
    url: SITE_URL,
    telephone: clinic.phone,
    email: clinic.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${clinic.address.line1}, ${clinic.address.line2}`,
      addressLocality: clinic.address.city,
      addressRegion: clinic.address.state,
      postalCode: clinic.address.postalCode,
      addressCountry: clinic.address.country,
    },
    description: clinic.strapline,
    openingHoursSpecification: clinic.hours
      .filter((h) => !h.closed)
      .map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${h.day}`,
        opens: h.open,
        closes: h.close,
      })),
    areaServed: clinic.address.city,
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
        />
        <a className="dc-skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        <span className="dc-sr-only">{fullAddress}</span>
      </body>
    </html>
  );
}
