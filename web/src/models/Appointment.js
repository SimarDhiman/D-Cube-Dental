import mongoose from 'mongoose';

/**
 * `seatKey` is what actually prevents double-booking. It is
 * `YYYY-MM-DD|HH:mm|<seat>` and is uniquely indexed, so two requests racing for
 * the last seat produce a duplicate-key error on one of them rather than two
 * patients holding the same chair. Cancelling clears the key (see `release`)
 * so the seat becomes bookable again.
 */
const AppointmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 24 },
    email: { type: String, trim: true, lowercase: true, maxlength: 160 },
    complaint: { type: String, required: true, trim: true, maxlength: 1200 },
    service: { type: String, trim: true, maxlength: 120 },

    date: { type: String, required: true, index: true }, // YYYY-MM-DD, clinic-local
    time: { type: String, required: true }, // HH:mm, clinic-local
    startAt: { type: Date, required: true, index: true }, // resolved UTC instant

    seat: { type: Number, required: true, min: 0 },
    seatKey: { type: String, required: true },

    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed', 'no-show'],
      default: 'pending',
      index: true,
    },

    reference: { type: String, required: true, unique: true },
    source: { type: String, default: 'website' },

    notifications: {
      patientWhatsApp: {
        state: { type: String, enum: ['pending', 'sent', 'failed', 'skipped'], default: 'pending' },
        detail: String,
        at: Date,
      },
      clinicEmail: {
        state: { type: String, enum: ['pending', 'sent', 'failed', 'skipped'], default: 'pending' },
        detail: String,
        at: Date,
      },
    },
  },
  { timestamps: true }
);

// One patient per seat per slot. Sparse so released seats do not collide.
AppointmentSchema.index({ seatKey: 1 }, { unique: true, sparse: true });
AppointmentSchema.index({ date: 1, time: 1, status: 1 });

/** Frees the seat so the slot shows as available again. */
AppointmentSchema.methods.release = function release() {
  this.status = 'cancelled';
  this.seatKey = undefined;
  return this.save();
};

export default mongoose.models.Appointment ||
  mongoose.model('Appointment', AppointmentSchema);
