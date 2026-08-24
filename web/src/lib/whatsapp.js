import { clinic } from '@/content/clinic';
import { formatDateLong, formatTime12 } from './time';

/**
 * Sends the patient their booking confirmation on WhatsApp.
 *
 * Two providers are supported; pick one with WHATSAPP_PROVIDER.
 *
 *  meta   — WhatsApp Cloud API (graph.facebook.com). Business-initiated
 *           messages MUST use a template approved in WhatsApp Manager, so
 *           this sends a template with positional body variables.
 *  twilio — Twilio's WhatsApp channel. Freeform text works from a sandbox
 *           number; production numbers still need an approved template.
 *
 * Anything unset falls back to 'none', which logs instead of sending so the
 * booking flow is fully testable without credentials.
 *
 * Never throws: a notification failure must not lose a real appointment.
 */
export async function sendPatientWhatsApp(appointment) {
  const provider = (process.env.WHATSAPP_PROVIDER || 'none').toLowerCase();

  const vars = {
    name: appointment.name,
    clinic: clinic.legalName,
    date: formatDateLong(appointment.date),
    time: formatTime12(appointment.time),
    reference: appointment.reference,
    phone: clinic.phoneDisplay,
  };

  const text =
    `Hello ${vars.name}, your appointment at ${vars.clinic} is booked for ` +
    `${vars.date} at ${vars.time}.\n\n` +
    `Booking reference: ${vars.reference}\n\n` +
    `Please arrive 10 minutes early. To reschedule, call ${vars.phone}.`;

  try {
    switch (provider) {
      case 'meta':
        return await sendViaMeta(appointment.phone, vars);
      case 'twilio':
        return await sendViaTwilio(appointment.phone, text);
      default:
        console.info('[whatsapp] provider not configured — would have sent:\n', text);
        return { state: 'skipped', detail: 'WHATSAPP_PROVIDER not configured' };
    }
  } catch (err) {
    console.error('[whatsapp] send failed:', err);
    return { state: 'failed', detail: String(err?.message || err).slice(0, 400) };
  }
}

async function sendViaMeta(toDigits, vars) {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const token = process.env.WHATSAPP_TOKEN;
  const template = process.env.WHATSAPP_TEMPLATE_NAME;
  const lang = process.env.WHATSAPP_TEMPLATE_LANG || 'en';

  if (!phoneNumberId || !token || !template) {
    return { state: 'skipped', detail: 'Meta WhatsApp env vars incomplete' };
  }

  // Body variables are positional — {{1}}…{{5}} in the approved template.
  const parameters = [vars.name, vars.clinic, vars.date, vars.time, vars.reference].map(
    (text) => ({ type: 'text', text })
  );

  const res = await fetch(
    `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: toDigits,
        type: 'template',
        template: {
          name: template,
          language: { code: lang },
          components: [{ type: 'body', parameters }],
        },
      }),
    }
  );

  const payload = await res.json().catch(() => ({}));

  if (!res.ok) {
    const detail = payload?.error?.message || `HTTP ${res.status}`;
    return { state: 'failed', detail: String(detail).slice(0, 400) };
  }

  return { state: 'sent', detail: payload?.messages?.[0]?.id || 'accepted' };
}

async function sendViaTwilio(toDigits, text) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_WHATSAPP_FROM; // e.g. whatsapp:+14155238886

  if (!sid || !authToken || !from) {
    return { state: 'skipped', detail: 'Twilio env vars incomplete' };
  }

  const body = new URLSearchParams({
    From: from.startsWith('whatsapp:') ? from : `whatsapp:${from}`,
    To: `whatsapp:+${toDigits}`,
    Body: text,
  });

  const res = await fetch(
    `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
    {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(`${sid}:${authToken}`).toString('base64')}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body,
    }
  );

  const payload = await res.json().catch(() => ({}));

  if (!res.ok) {
    return {
      state: 'failed',
      detail: String(payload?.message || `HTTP ${res.status}`).slice(0, 400),
    };
  }

  return { state: 'sent', detail: payload?.sid || 'accepted' };
}
