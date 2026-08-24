'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { testimonials } from '@/content/testimonials';
import { clinic } from '@/content/clinic';
import './Testimonials.css';

const AUTOPLAY_MS = 7000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;
  const timer = useRef(null);

  const go = useCallback(
    (next) => setIndex(((next % count) + count) % count),
    [count]
  );

  useEffect(() => {
    if (paused) return undefined;
    timer.current = setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => clearTimeout(timer.current);
  }, [index, paused, go]);

  const active = testimonials[index];

  return (
    <section className="dc-section dc-section--mint">
      <div className="dc-container">
        <div className="dc-head dc-head--center">
          <span className="dc-eyebrow">Words from our patients</span>
          <h2>What it is actually like to be treated here</h2>
          <p>
            Reviews left by people who walked in nervous. Read the unfiltered
            set on Google.
          </p>
        </div>

        <div
          className="dc-quotes"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <button
            type="button"
            className="dc-quotes__nav dc-quotes__nav--prev"
            onClick={() => go(index - 1)}
            aria-label="Previous review"
          >
            <Arrow dir="left" />
          </button>

          <figure className="dc-quotes__card" aria-live="polite">
            <span className="dc-quotes__mark" aria-hidden="true">“</span>
            <div className="dc-quotes__stars" aria-label={`${active.rating} out of 5 stars`}>
              {'★'.repeat(active.rating)}
            </div>
            <blockquote>{active.quote}</blockquote>
            <figcaption>
              <strong>{active.name}</strong>
              <span>{active.treatment}</span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="dc-quotes__nav dc-quotes__nav--next"
            onClick={() => go(index + 1)}
            aria-label="Next review"
          >
            <Arrow dir="right" />
          </button>
        </div>

        <div className="dc-quotes__dots" role="tablist" aria-label="Choose a review">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Review ${i + 1} of ${count}`}
              className={i === index ? 'is-active' : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>

        <p className="dc-quotes__cta">
          <a href={clinic.googleReviewsUrl} target="_blank" rel="noopener noreferrer">
            Read all reviews on Google →
          </a>
        </p>
      </div>
    </section>
  );
}

function Arrow({ dir }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={dir === 'left' ? 'M19 12H6M12 5.5L5.5 12l6.5 6.5' : 'M5 12h13M12 5.5l6.5 6.5-6.5 6.5'}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
