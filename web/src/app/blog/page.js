import Link from 'next/link';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { posts } from '@/content/posts';
import '../home.css';

export const metadata = {
  title: 'Blog',
  description:
    'Plain-language articles from the dentists at D Cube — implant costs, root canal reality, aligners versus braces and more.',
};

const fmt = (date) =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${date}T12:00:00Z`));

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Straight answers, written by the dentists treating you"
        description="No filler and no scare tactics — just the questions we get asked most often, answered properly."
        crumbs={[{ label: 'Blog' }]}
      />

      <section className="dc-section">
        <div className="dc-container">
          <div className="dc-posts">
            {posts.map((post) => (
              <article className="dc-post" key={post.slug}>
                <div className="dc-post__media">
                  <Image src={post.image} alt="" width={560} height={315} sizes="(max-width: 700px) 100vw, 33vw" />
                </div>
                <div className="dc-post__body">
                  <div className="dc-post__meta">
                    <time dateTime={post.date}>{fmt(post.date)}</time>
                    <span>·</span>
                    <span>{post.readingMinutes} min read</span>
                  </div>
                  <h3>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="dc-post__read">
                    Read article →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Still have a question we have not answered?" />
    </>
  );
}
