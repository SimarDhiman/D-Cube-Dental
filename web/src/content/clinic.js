// ─────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH for clinic details.
// Everything else in the site reads from here, so one edit updates
// the header, footer, contact page, schema.org markup and emails.
// ─────────────────────────────────────────────────────────────

export const clinic = {
  name: 'D Cube Dental',
  legalName: 'D Cube Dental Smile & Implant Clinic',
  tagline: 'Smile & Implant Clinic',
  strapline: 'Advanced Dental Care With Precision & Compassion',

  address: {
    line1: 'First Floor, DSS - 166',
    line2: 'Sector 25',
    city: 'Panchkula',
    state: 'Haryana',
    postalCode: '134116',
    country: 'IN',
  },

  phone: '+918283829449',
  phoneDisplay: '+91 82838 29449',
  whatsapp: '918283829449',
  email: 'dcubedentalclinic@gmail.com',

  mapEmbedUrl:
    'https://www.google.com/maps?q=D+Cube+Smile+and+Implant+Clinic+Sector+25+Panchkula&output=embed',
  mapLinkUrl:
    'https://www.google.com/maps/place/D+Cube+Smile+and+Implant+Clinic/@30.6697513,76.8848616,17z/',
  googleReviewsUrl:
    'https://www.google.com/maps/place/D+Cube+Smile+and+Implant+Clinic/@30.6697513,76.8848616,17z/',

  social: {
    facebook: 'https://facebook.com/', // PLACEHOLDER
    instagram: 'https://www.instagram.com/d_cube_dental/',
    youtube: 'https://youtube.com/', // PLACEHOLDER
  },

  hours: [
    { day: 'Monday', open: '10:00', close: '20:00' },
    { day: 'Tuesday', open: '10:00', close: '20:00' },
    { day: 'Wednesday', open: '10:00', close: '20:00' },
    { day: 'Thursday', open: '10:00', close: '20:00' },
    { day: 'Friday', open: '10:00', close: '20:00' },
    { day: 'Saturday', open: '10:00', close: '20:00' },
    { day: 'Sunday', open: '15:00', close: '20:00' },
  ],

  breakWindow: { start: '13:30', end: '14:30' },

  slotMinutes: 30,
  slotCapacity: 1,
  minLeadHours: 2,
  maxAdvanceDays: 60,

  accreditation: '',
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
