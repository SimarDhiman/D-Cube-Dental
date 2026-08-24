import { clinic } from '@/content/clinic';
import './FloatingActions.css';

/**
 * Persistent call + WhatsApp buttons. On phones these collapse to a
 * bottom bar, which is where the majority of clinic enquiries come from.
 */
export default function FloatingActions() {
  const waHref = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(
    "Hello D Cube Dental, I'd like to ask about an appointment."
  )}`;

  return (
    <div className="dc-float">
      <a
        href={waHref}
        className="dc-float__btn dc-float__btn--wa"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2a9.9 9.9 0 00-8.5 15l-1.3 4.8 4.9-1.3A9.9 9.9 0 1012.04 2zm0 1.8a8.1 8.1 0 116.9 12.4l-.3.5.7 2.6-2.7-.7-.5.3a8.1 8.1 0 01-4.1 1.1 8.1 8.1 0 010-16.2zm-3.3 4c-.2 0-.5 0-.7.4-.3.4-1 .9-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.1 5 4.2 2.5.9 3 .8 3.5.7.6 0 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4l-.7-.4-1.8-.9c-.3 0-.5-.1-.7.2l-.9 1.1c-.2.2-.3.3-.6.1-.3-.1-1.4-.5-2.6-1.6a9.7 9.7 0 01-1.8-2.2c-.2-.3 0-.5.1-.6l.5-.6.3-.5v-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.4z" />
        </svg>
        <span>WhatsApp</span>
      </a>

      <a href={`tel:${clinic.phone}`} className="dc-float__btn dc-float__btn--call">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.2a2 2 0 012.1-.5c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Call Now</span>
      </a>
    </div>
  );
}
