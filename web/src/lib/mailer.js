import nodemailer from 'nodemailer';
import { clinic } from '@/content/clinic';
import { formatDateLong, formatTime12 } from './time';

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;

  const port = Number(process.env.SMTP_PORT || 587);

  transporter = nodemailer.createTransport({
    host,
    port,
    // Port 465 is implicit TLS; 587 upgrades via STARTTLS.
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465,
    auth: { user, pass },
  });

  return transporter;
}

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/**
 * Emails the clinic the details of a new booking.
 * Never throws — a mail outage must not lose the appointment.
 */
export async function sendClinicEmail(appointment) {
  const tx = getTransporter();
  const to = process.env.MAIL_TO || clinic.email;

  const rows = [
    ['Reference', appointment.reference],
    ['Patient', appointment.name],
    ['Phone', `+${appointment.phone}`],
    ['Email', appointment.email || '—'],
    ['Date', formatDateLong(appointment.date)],
    ['Time', formatTime12(appointment.time)],
    ['Treatment', appointment.service || 'Not specified'],
    ['Complaint', appointment.complaint],
  ];

  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');

  const html = `
    <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:600px;margin:0 auto;color:#0d2437">
      <div style="background:#0a2a43;color:#fff;padding:22px 24px;border-radius:12px 12px 0 0">
        <div style="font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#6fe3e0">New appointment request</div>
        <div style="font-size:22px;font-weight:600;margin-top:4px">${esc(appointment.name)}</div>
        <div style="font-size:14px;color:#a9c4d8;margin-top:2px">
          ${esc(formatDateLong(appointment.date))} · ${esc(formatTime12(appointment.time))}
        </div>
      </div>
      <table style="width:100%;border-collapse:collapse;border:1px solid #dce7f1;border-top:none;border-radius:0 0 12px 12px">
        <tbody>
          ${rows
            .map(
              ([k, v]) => `
            <tr>
              <td style="padding:11px 16px;border-bottom:1px solid #eef4f9;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#6b8299;width:130px;vertical-align:top">${esc(k)}</td>
              <td style="padding:11px 16px;border-bottom:1px solid #eef4f9;font-size:15px;color:#0d2437">${esc(v)}</td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
      <p style="font-size:13px;color:#6b8299;margin-top:16px">
        Call the patient on <a href="tel:+${esc(appointment.phone)}">+${esc(appointment.phone)}</a>
        to confirm. This request came from the website booking form.
      </p>
    </div>`;

  if (!tx) {
    console.info('[mail] SMTP not configured — would have emailed', to, '\n', text);
    return { state: 'skipped', detail: 'SMTP env vars incomplete' };
  }

  try {
    const info = await tx.sendMail({
      from: process.env.MAIL_FROM || `"D Cube Website" <${process.env.SMTP_USER}>`,
      to,
      replyTo: appointment.email || undefined,
      subject: `New booking · ${appointment.name} · ${appointment.date} ${appointment.time} · ${appointment.reference}`,
      text,
      html,
    });
    return { state: 'sent', detail: info.messageId || 'accepted' };
  } catch (err) {
    console.error('[mail] send failed:', err);
    return { state: 'failed', detail: String(err?.message || err).slice(0, 400) };
  }
}
