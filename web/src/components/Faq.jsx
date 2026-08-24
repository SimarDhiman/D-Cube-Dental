'use client';

import { useState } from 'react';
import './Faq.css';

export default function Faq({ items, title = 'Common questions' }) {
  const [open, setOpen] = useState(0);

  if (!items?.length) return null;

  return (
    <div className="dc-faq">
      <h2 className="dc-faq__title">{title}</h2>
      <ul>
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <li key={item.q} className={isOpen ? 'is-open' : undefined}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>{item.q}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </button>
              {isOpen && <div className="dc-faq__answer"><p>{item.a}</p></div>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
