# D Cube Dental — website

Next.js 15 (App Router, JavaScript) marketing site and appointment booking
system for D Cube Dental Smile & Implant Clinic.

## Running it

```bash
cd web
npm install
npm run dev:db        # http://localhost:3000, with a real local database
```

This starts the site **and** a real MongoDB (auto-downloaded, no signup, no
install) in one command. Bookings made against `localhost:3000` are actually
saved to disk in `web/.local-db/` and survive restarting this command. Watch
what's been saved from a second terminal:

```bash
npm run dev:inspect   # lists every appointment currently saved
```

`npm run dev` (without `:db`) also works, but without `MONGODB_URI` set the
booking page still renders and shows the slot grid — submitting just returns
a "call us instead" message rather than crashing, so the rest of the site is
still fully testable. Without SMTP or WhatsApp credentials, notifications log
to the console instead of sending.

For a deployed site, point `MONGODB_URI` in `.env.local` (copy from
`.env.example`) at a real MongoDB Atlas connection string instead — the local
database above is a development convenience only and is not meant to be the
production database.

```bash
npm run build        # production build
npm start             # serve the build
npm run test:booking  # end-to-end booking test on an in-memory MongoDB
```

## Layout

```
src/
├── app/
│   ├── layout.js              root shell, fonts, schema.org Dentist markup
│   ├── page.js                homepage
│   ├── about/ doctors/ services/ gallery/ blog/ contact/
│   ├── book/                  booking form, plus book/confirmed/ (success page)
│   ├── privacy/ terms/ not-found.js
│   ├── sitemap.js robots.js
│   └── api/
│       ├── availability/      GET  — slot grid + live booked state for a date
│       └── appointments/      POST — create a booking, fire notifications
├── components/                one .jsx + one .css per component
│   └── booking/               Calendar, BookingForm
├── content/                   ← all editable copy lives here
│   ├── clinic.js              address, phone, hours, slot rules
│   ├── services.js            12 services → 12 generated pages
│   ├── doctors.js  testimonials.js  posts.js
├── lib/
│   ├── time.js                timezone-correct date/time helpers
│   ├── slots.js               slot generation and availability rules
│   ├── validate.js            server-side payload validation
│   ├── db.js  mailer.js  whatsapp.js  rateLimit.js
└── models/Appointment.js
```

### Editing content

Nearly all copy is data, not markup. Adding an entry to `content/services.js`
creates its page, its nav dropdown entry, its card on the services index and
its sitemap row — no new files needed. `content/clinic.js` is the single
source of truth for the address, phone number, opening hours and booking
rules; it feeds the header, footer, contact page, structured data and emails.

Everything marked `PLACEHOLDER` in `content/` needs replacing with the real
clinic details before launch.

## How booking works

1. The calendar disables days the clinic is closed, days in the past, and
   anything beyond `clinic.maxAdvanceDays`.
2. Choosing a date calls `GET /api/availability?date=…`, which builds the slot
   grid from opening hours, subtracts the lunch break, and marks each slot
   green (available) or red (taken, already passed, or inside the
   `minLeadHours` notice window).
3. `POST /api/appointments` re-validates everything server-side — the client's
   view of availability is treated as a hint, never as authority.
4. Each booking claims a `seatKey` of `date|time|seat`, uniquely indexed. Two
   requests racing for the last chair produce a duplicate-key error on one of
   them, which becomes a 409 rather than a double-booking. `slotCapacity` in
   `content/clinic.js` sets how many chairs exist per slot.
5. Once the booking is durable, the patient's WhatsApp confirmation and the
   clinic's notification email are sent in parallel. Neither failing can lose
   the appointment — the outcome is recorded on the document under
   `notifications` and the patient still gets their reference.
6. The submit button disables the instant it's clicked and stays disabled
   through a successful submission (only an error re-enables it). On success
   the form is cleared and the browser is redirected to
   `/book/confirmed?ref=…`, a dedicated "Appointment booked successfully"
   page, which then redirects to the homepage after an 8-second countdown (or
   immediately if the visitor clicks "Go to homepage now"). Visiting that
   confirmation URL without a valid reference bounces straight back to
   `/book` — it's a receipt page, not a route with its own content.

### Where the data lives

Every field submitted — name, phone, email, complaint, treatment, date, time,
plus a server-generated reference and the outcome of each notification — is
saved as one document in the `appointments` collection of the MongoDB
database at `MONGODB_URI`, via the schema in `src/models/Appointment.js`.
There is no other datastore and no in-memory queue: if it's not in MongoDB,
it isn't saved. `npm run dev:inspect` (see above) reads directly from that
collection.

Data is only as safe as the database it's pointed at. For production: use
MongoDB Atlas (encrypts data at rest by default), restrict its network access
list rather than allowing `0.0.0.0/0`, give the connection string's database
user only the permissions it needs on that one database, and never commit
`.env.local` (it's already gitignored). Phone/email/complaint are stored as
plain text, not encrypted at the field level — that's standard for a
clinic's own appointment records (reception needs to read and search them)
but means database access itself is the security boundary; it is not a
substitute for restricting who can reach that database.

### Timezones

All appointment dates and times are clinic-local wall-clock values, resolved
to a UTC instant on save. Set `CLINIC_TIMEZONE` **and**
`NEXT_PUBLIC_CLINIC_TIMEZONE` to the same value so the browser calendar and
the server agree on what "today" is.

### WhatsApp providers

`WHATSAPP_PROVIDER` selects between:

- **`meta`** — WhatsApp Cloud API. Business-initiated messages must use a
  template approved in WhatsApp Manager. Create one with five body variables
  in this order: patient name, clinic name, date, time, reference.
- **`twilio`** — Twilio's WhatsApp channel. Freeform text works from the
  sandbox number; production senders still need an approved template.
- **`none`** (default) — logs the message it would have sent.

### Abuse controls

A hidden honeypot field plus a per-IP fixed-window limiter (5 bookings per 10
minutes). The limiter is in-process, so it holds for a single instance only —
behind multiple replicas, move `lib/rateLimit.js` to Redis or Upstash.

## Known gaps before launch

- Every `PLACEHOLDER` in `src/content/` (address, phone, doctors, reviews,
  gallery photos, Google Maps embed).
- `privacy` and `terms` are templates and need legal review.
- No admin view — bookings land in MongoDB and in the clinic's inbox. A
  reception dashboard for confirming and cancelling is the obvious next piece.
- Patient reviews and gallery images must not be published without written
  consent.
