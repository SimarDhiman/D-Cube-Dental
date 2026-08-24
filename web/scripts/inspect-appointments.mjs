/**
 * `npm run dev:inspect` — lists everything currently saved in the local dev
 * database started by `npm run dev:db`. Run it in a second terminal while
 * that is running, book something on the site, then run this again.
 */
import mongoose from 'mongoose';
import { LOCAL_MONGO_URI } from './local-db-config.mjs';
import Appointment from '../src/models/Appointment.js';

async function main() {
  try {
    await mongoose.connect(LOCAL_MONGO_URI, { serverSelectionTimeoutMS: 3000 });
  } catch {
    console.error(
      `\nCould not reach the local database at ${LOCAL_MONGO_URI}.\n` +
        'Is it running? Start it in another terminal with: npm run dev:db\n'
    );
    process.exit(1);
  }

  const appointments = await Appointment.find({}).sort({ createdAt: -1 }).lean();

  if (appointments.length === 0) {
    console.log('\nNo appointments saved yet. Book one at http://localhost:3000/book\n');
  } else {
    console.log(`\n${appointments.length} appointment(s) saved:\n`);
    for (const a of appointments) {
      console.log(
        `  ${a.reference}  ${a.date} ${a.time}  ${a.status.padEnd(9)} ` +
          `${a.name}  +${a.phone}${a.email ? `  ${a.email}` : ''}`
      );
      console.log(`           treatment: ${a.service || 'not specified'}`);
      console.log(`           complaint: ${a.complaint}`);
      console.log(
        `           whatsapp: ${a.notifications?.patientWhatsApp?.state ?? 'pending'}` +
          `   email: ${a.notifications?.clinicEmail?.state ?? 'pending'}`
      );
      console.log('');
    }
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
