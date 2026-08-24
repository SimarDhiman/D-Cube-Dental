import Link from 'next/link';
import './PageHero.css';

/**
 * Banner used at the top of every page except the homepage.
 * `crumbs` is an array of { label, href? } — the last item is the current page.
 */
export default function PageHero({ eyebrow, title, description, crumbs = [] }) {
  return (
    <section className="dc-pagehero">
      <div className="dc-pagehero__bg" aria-hidden="true" />
      <div className="dc-container dc-pagehero__inner">
        {crumbs.length > 0 && (
          <nav className="dc-crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              {crumbs.map((c, i) => (
                <li key={c.label} aria-current={i === crumbs.length - 1 ? 'page' : undefined}>
                  {c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && <span className="dc-eyebrow dc-pagehero__eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p className="dc-lead">{description}</p>}
      </div>
    </section>
  );
}
