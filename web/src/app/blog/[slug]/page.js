import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { getPost, posts } from '@/content/posts';
import { clinic } from '@/content/clinic';
import './post.css';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: 'Article not found' };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

const fmt = (date) =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${date}T12:00:00Z`));

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: clinic.legalName },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow="Blog"
        title={post.title}
        crumbs={[{ label: 'Blog', href: '/blog' }, { label: post.title }]}
      />

      <article className="dc-section">
        <div className="dc-container dc-container--narrow">
          <div className="dc-postmeta">
            <span>{post.author}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{fmt(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min read</span>
          </div>

          <div className="dc-postcover">
            <Image src={post.image} alt="" width={900} height={500} priority sizes="(max-width: 820px) 100vw, 780px" />
          </div>

          <div className="dc-prose dc-postbody">
            {post.body.map((block, i) =>
              block.h ? <h2 key={i}>{block.h}</h2> : <p key={i}>{block.p}</p>
            )}
          </div>

          <aside className="dc-postnote">
            <strong>A note on medical advice</strong>
            <p>
              This article is general information, not a diagnosis. Dental
              problems vary enormously between people, and the right answer for
              you depends on an examination. If something is hurting, book an
              appointment or call {clinic.phoneDisplay}.
            </p>
          </aside>
        </div>
      </article>

      <CtaBand />

      <section className="dc-section">
        <div className="dc-container dc-container--narrow">
          <h2 style={{ marginBottom: 20 }}>Keep reading</h2>
          <ul className="dc-morelist">
            {more.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`}>
                  <strong>{p.title}</strong>
                  <span>{p.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
