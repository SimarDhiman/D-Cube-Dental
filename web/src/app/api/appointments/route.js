import { NextResponse } from 'next/server';
import connectDb from '@/lib/db';
import Appointment from '@/models/Appointment';
import { clinic } from '@/content/clinic';
import { buildAvailability } from '@/lib/slots';
import { makeReference, validateBooking } from '@/lib/validate';
import { zonedToUtc } from '@/lib/time';
import { sendPatientWhatsApp } from '@/lib/whatsapp';
import { sendClinicEmail } from '@/lib/mailer';
import { clientIp, rateLimit } from '@/lib/rateLimit';

export const dynamic = 'force-dynamic';

const DUPLICATE_KEY = 11000;

/** POST /api/appointments — create a booking and fire the notifications. */
export async function POST(request) {
  const ip = clientIp(request);
  const limit = rateLimit(`book:${ip}`);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Too many booking attempts. Please try again in a few minutes, or call ${clinic.phoneDisplay}.`,
      },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Malformed request.' }, { status: 400 });
  }

  const result = validateBooking(body);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, message: 'Please correct the highlighted fields.', errors: result.errors },
      { status: 422 }
    );
  }

  const data = result.data;

  // When no database is configured, degrade gracefully: log the booking to
  // the console and return success so the form flow completes.
  const dbAvailable = !!process.env.MONGODB_URI;

  if (!dbAvailable) {
    const reference = makeReference();
    console.info(
      `[appointments] NO DATABASE — booking logged to console only\n` +
        `  reference=${reference} date=${data.date} time=${data.time}\n` +
        `  patient="${data.name}" phone=+${data.phone} service="${data.service || ''}"\n` +
        `  notes="${data.notes || ''}"`
    );

    return NextResponse.json(
      {
        ok: true,
        reference,
        date: data.date,
        time: data.time,
        whatsAppSent: false,
        message: 'Your appointment request has been received.',
      },
      { status: 201 }
    );
  }

  try {
    await connectDb();
  } catch (err) {
    console.error('[appointments] database unavailable:', err.message);
    return NextResponse.json(
      {
        ok: false,
        message: `We could not reach our booking system. Please call us on ${clinic.phoneDisplay} and we will book you in directly.`,
      },
      { status: 503 }
    );
  }

  // Re-check the slot server-side. The client's view of availability may be
  // minutes stale, and lead-time rules must not be bypassable from the form.
  const existing = await Appointment.find(
    { date: data.date, time: data.time, status: { $in: ['pending', 'confirmed'] } },
    { seat: 1 }
  ).lean();

  const taken = new Map([[data.time, existing.length]]);
  const slotState = buildAvailability(data.date, taken).find((s) => s.time === data.time);

  if (!slotState || slotState.status !== 'available') {
    return NextResponse.json(
      {
        ok: false,
        message: slotState?.reason
          ? `That slot is no longer available (${slotState.reason.toLowerCase()}). Please pick another time.`
          : 'That slot is no longer available. Please pick another time.',
        errors: { time: 'Slot unavailable' },
        refresh: true,
      },
      { status: 409 }
    );
  }

  const startAt = zonedToUtc(data.date, data.time);
  const usedSeats = new Set(existing.map((e) => e.seat));

  // Try each free seat in turn; the unique index on seatKey settles any race.
  let saved = null;
  let lastError = null;

  for (let seat = 0; seat < clinic.slotCapacity; seat += 1) {
    if (usedSeats.has(seat)) continue;
    try {
      saved = await Appointment.create({
        ...data,
        startAt,
        seat,
        seatKey: `${data.date}|${data.time}|${seat}`,
        reference: makeReference(),
        status: 'pending',
      });
      break;
    } catch (err) {
      lastError = err;
      if (err?.code !== DUPLICATE_KEY) throw err;
      // Someone took this seat between the read and the write — try the next.
    }
  }

  if (!saved) {
    console.warn('[appointments] all seats taken for', data.date, data.time, lastError?.message);
    return NextResponse.json(
      {
        ok: false,
        message: 'Someone just took that slot. Please choose another time.',
        errors: { time: 'Slot unavailable' },
        refresh: true,
      },
      { status: 409 }
    );
  }

  console.info(
    `[appointments] saved to MongoDB — _id=${saved._id} reference=${saved.reference} ` +
      `${saved.date} ${saved.time} patient="${saved.name}" phone=+${saved.phone}`
  );

  // Notifications run after the booking is durable, and in parallel.
  // Neither failing is allowed to lose the appointment.
  const [waResult, mailResult] = await Promise.all([
    sendPatientWhatsApp(saved),
    sendClinicEmail(saved),
  ]);

  saved.notifications = {
    patientWhatsApp: { ...waResult, at: new Date() },
    clinicEmail: { ...mailResult, at: new Date() },
  };
  await saved.save().catch((err) =>
    console.error('[appointments] could not record notification state:', err.message)
  );

  return NextResponse.json(
    {
      ok: true,
      reference: saved.reference,
      date: saved.date,
      time: saved.time,
      whatsAppSent: waResult.state === 'sent',
      message: 'Your appointment request has been received.',
    },
    { status: 201 }
  );
}
