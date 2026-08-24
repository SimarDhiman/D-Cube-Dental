import { NextResponse } from 'next/server';
import connectDb from '@/lib/db';
import Appointment from '@/models/Appointment';
import { buildAvailability, dateRejection } from '@/lib/slots';
import { clinic } from '@/content/clinic';
import { weekdayOf } from '@/lib/time';

export const dynamic = 'force-dynamic';

/** GET /api/availability?date=YYYY-MM-DD */
export async function GET(request) {
  const date = request.nextUrl.searchParams.get('date') || '';

  const rejection = dateRejection(date);
  if (rejection) {
    return NextResponse.json(
      { date, closed: true, reason: rejection, slots: [] },
      { status: 200 }
    );
  }

  // Count seats already held for each time on this date.
  const taken = new Map();
  let degraded = false;

  try {
    await connectDb();
    const booked = await Appointment.find(
      { date, status: { $in: ['pending', 'confirmed'] } },
      { time: 1 }
    ).lean();

    for (const row of booked) {
      taken.set(row.time, (taken.get(row.time) || 0) + 1);
    }
  } catch (err) {
    // Show the grid rather than a dead page; every slot reads as available and
    // the booking POST will still reject a genuine clash on the unique index.
    console.error('[availability] database unavailable:', err.message);
    degraded = true;
  }

  return NextResponse.json({
    date,
    weekday: weekdayOf(date),
    closed: false,
    reason: null,
    slotMinutes: clinic.slotMinutes,
    degraded,
    slots: buildAvailability(date, taken),
  });
}
