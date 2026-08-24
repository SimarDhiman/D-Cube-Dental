import { Suspense } from 'react';
import ConfirmedClient from './ConfirmedClient';

export const metadata = {
  title: 'Appointment Booked',
  robots: { index: false, follow: false }, // transient, personalised page — not for search
};

export default function ConfirmedPage() {
  return (
    <Suspense fallback={null}>
      <ConfirmedClient />
    </Suspense>
  );
}
