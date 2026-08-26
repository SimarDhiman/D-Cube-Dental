'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { services } from '@/content/services';
import { clinic } from '@/content/clinic';
import './Header.css';

const NAV = [
  { label: 'Home', href: '/' },
  {
    label: 'Our Clinic',
    href: '/about',
    children: [
      { label: 'About D Cube', href: '/about' },
      { label: 'Meet the Doctor', href: '/doctors' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'All Services', href: '/services' },
      ...services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
    ],
  },
  { label: 'Smile Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const closeTimer = useRef(null);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setOpen(false);
    setExpanded(null);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      setActiveDropdown(null);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll behind the drawer.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href.split('#')[0]);

  return (
    <header className={`dc-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="dc-topbar">
        <div className="dc-container dc-topbar__inner">
          <div className="dc-topbar__right">
            <a href={`tel:${clinic.phone}`} className="dc-topbar__item">
              <PhoneIcon /> {clinic.phoneDisplay}
            </a>
            <a href={`mailto:${clinic.email}`} className="dc-topbar__item dc-topbar__item--hide-sm">
              <MailIcon /> {clinic.email}
            </a>
          </div>
        </div>
      </div>

      <div className="dc-container dc-header__bar">
        <Link href="/" className="dc-brand" aria-label={`${clinic.legalName} — home`}>
          <Image
            src="/images/logo_test.png"
            alt=""
            width={52}
            height={52}
            className="dc-brand__mark"
            priority
          />
          <span className="dc-brand__text">
            <strong>D Cube</strong>
            <small>{clinic.tagline}</small>
          </span>
        </Link>

        <nav className="dc-nav" aria-label="Primary">
          <ul className="dc-nav__list">
            {NAV.map((item) => (
              <li
                key={item.label}
                className={`dc-nav__item${item.children ? ' has-children' : ''}${activeDropdown === item.label ? ' is-dropdown-open' : ''}`}
                onMouseEnter={() => {
                  if (item.children) {
                    clearTimeout(closeTimer.current);
                    setActiveDropdown(item.label);
                  }
                }}
                onMouseLeave={() => {
                  if (item.children) {
                    closeTimer.current = setTimeout(() => setActiveDropdown(null), 120);
                  }
                }}
              >
                <Link
                  href={item.href}
                  className={`dc-nav__link${isActive(item.href) ? ' is-active' : ''}`}
                  onClick={() => setActiveDropdown(null)}
                >
                  {item.label}
                  {item.children && <ChevronIcon />}
                </Link>

                {item.children && (
                  <div className="dc-dropdown">
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} onClick={() => setActiveDropdown(null)}>{child.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="dc-header__actions">
          <Link href="/book" className="dc-btn dc-btn--primary dc-btn--sm dc-header__cta">
            Book Appointment
          </Link>
          <button
            type="button"
            className="dc-burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={open ? 'is-open' : ''} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`dc-drawer${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
      >
        <nav className="dc-drawer__nav" aria-label="Mobile">
          <ul>
            {NAV.map((item) => (
              <li key={item.label}>
                <div className="dc-drawer__row">
                  <Link
                    href={item.href}
                    className={isActive(item.href) ? 'is-active' : undefined}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={expanded === item.label}
                      onClick={() =>
                        setExpanded((v) => (v === item.label ? null : item.label))
                      }
                    >
                      <ChevronIcon />
                    </button>
                  )}
                </div>
                {item.children && expanded === item.label && (
                  <ul className="dc-drawer__sub">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href}>{child.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="dc-drawer__foot">
          <Link href="/book" className="dc-btn dc-btn--primary dc-btn--block">
            Book Appointment
          </Link>
          <a href={`tel:${clinic.phone}`} className="dc-btn dc-btn--ghost dc-btn--block">
            Call {clinic.phoneDisplay}
          </a>
        </div>
      </div>

      {open && <div className="dc-scrim" onClick={() => setOpen(false)} aria-hidden="true" />}
    </header>
  );
}

function ChevronIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.2a2 2 0 012.1-.5c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
      <path d="M3 6.5l9 6.5 9-6.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
