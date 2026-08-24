'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import './Gallery.css';

/**
 * Masonry-ish smile gallery with a keyboard-navigable lightbox.
 * `items` is [{ src, alt, caption? }].
 */
export default function Gallery({ items }) {
  const [open, setOpen] = useState(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (delta) =>
      setOpen((i) => (i === null ? null : (i + delta + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, close, step]);

  return (
    <>
      <ul className="dc-gallery">
        {items.map((item, i) => (
          <li key={`${item.src}-${i}`} className="dc-gallery__item">
            <button type="button" onClick={() => setOpen(i)} aria-label={`Enlarge: ${item.alt}`}>
              <Image
                src={item.src}
                alt={item.alt}
                width={640}
                height={640}
                sizes="(max-width: 640px) 50vw, 25vw"
              />
              {item.caption && <span className="dc-gallery__cap">{item.caption}</span>}
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div className="dc-lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">
          <button type="button" className="dc-lightbox__close" onClick={close} aria-label="Close">
            ✕
          </button>
          <button
            type="button"
            className="dc-lightbox__nav dc-lightbox__nav--prev"
            onClick={() => step(-1)}
            aria-label="Previous image"
          >
            ‹
          </button>

          <figure className="dc-lightbox__figure">
            <Image
              src={items[open].src}
              alt={items[open].alt}
              width={1400}
              height={1000}
              sizes="90vw"
            />
            <figcaption>
              {items[open].caption || items[open].alt}
              <span>
                {open + 1} / {items.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="dc-lightbox__nav dc-lightbox__nav--next"
            onClick={() => step(1)}
            aria-label="Next image"
          >
            ›
          </button>

          <div className="dc-lightbox__scrim" onClick={close} aria-hidden="true" />
        </div>
      )}
    </>
  );
}
