// ─────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH for clinic details.
// TODO: replace every value marked PLACEHOLDER with the real one.
// Everything else in the site reads from here, so one edit updates
// the header, footer, contact page, schema.org markup and emails.
// ─────────────────────────────────────────────────────────────

export const clinic = {
  name: 'D Cube Dental',
  legalName: 'D Cube Dental Smile & Implant Clinic',
  tagline: 'Smile & Implant Clinic',
  strapline: 'Advanced Dental Care With Precision & Compassion',

  // PLACEHOLDER — real address
  address: {
    line1: 'SCO 24, First Floor',
    line2: 'Sector 17, Main Market',
    city: 'Chandigarh',
    state: 'Punjab',
    postalCode: '160017',
    country: 'IN',
  },

  phone: '+919000000000', // PLACEHOLDER — dial-able form, no spaces
  phoneDisplay: '+91 90000 00000', // PLACEHOLDER
  whatsapp: '919000000000', // PLACEHOLDER — country code + number, no +
  email: 'hello@dcubedental.com', // PLACEHOLDER

  // PLACEHOLDER — from Google Maps > Share > Embed a map
  mapEmbedUrl:
    'https://www.google.com/maps?q=Sector+17+Chandigarh&output=embed',
  mapLinkUrl: 'https://maps.google.com/?q=Sector+17+Chandigarh',
  googleReviewsUrl: 'https://g.page/r/placeholder/review', // PLACEHOLDER

  social: {
    facebook: 'https://facebook.com/', // PLACEHOLDER
    instagram: 'https://instagram.com/', // PLACEHOLDER
    youtube: 'https://youtube.com/', // PLACEHOLDER
  },

  // Used by the booking page to build time slots and by the footer.
  // `closed: true` days offer no slots at all.
  hours: [
    { day: 'Monday', open: '10:00', close: '20:00' },
    { day: 'Tuesday', open: '10:00', close: '20:00' },
    { day: 'Wednesday', open: '10:00', close: '20:00' },
    { day: 'Thursday', open: '10:00', close: '20:00' },
    { day: 'Friday', open: '10:00', close: '20:00' },
    { day: 'Saturday', open: '10:00', close: '20:00' },
    { day: 'Sunday', open: '15:00', close: '20:00' },
  ],

  // Lunch break — no slots generated inside this window.
  breakWindow: { start: '13:30', end: '14:30' },

  slotMinutes: 30,
  // How many patients can hold the same slot (number of chairs/dentists).
  slotCapacity: 1,
  // Bookings must be at least this far ahead, and at most this far out.
  minLeadHours: 2,
  maxAdvanceDays: 60,

  accreditation: 'ISO 9001:2015 Certified', // PLACEHOLDER
};

export const HOURS_SUMMARY = [
  { label: 'Monday – Saturday', value: '10:00 AM – 8:00 PM' },
  { label: 'Sunday', value: '3:00 PM – 8:00 PM' },
];

export const fullAddress = [
  clinic.address.line1,
  clinic.address.line2,
  `${clinic.address.city}, ${clinic.address.state} ${clinic.address.postalCode}`,
].join(', ');
