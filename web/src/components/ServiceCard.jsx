import Link from 'next/link';
import Image from 'next/image';
import './ServiceCard.css';

export default function ServiceCard({ service }) {
  return (
    <article className="dc-svc">
      <Link href={`/services/${service.slug}`} className="dc-svc__link">
        <div className="dc-svc__media">
          <Image
            src={service.image}
            alt=""
            width={520}
            height={360}
            sizes="(max-width: 700px) 100vw, 33vw"
          />
        </div>
        <div className="dc-svc__body">
          <h3>{service.title}</h3>
          <p>{service.short}</p>
          <span className="dc-svc__more">
            Learn more
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h13M12 5.5l6.5 6.5-6.5 6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </Link>
    </article>
  );
}
