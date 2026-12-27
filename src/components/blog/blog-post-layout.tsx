import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { BlogPostingJsonLd } from '@/components/json-ld/blog-posting'
import { BreadcrumbJsonLd } from '@/components/json-ld/breadcrumb'
import { FaqPageJsonLd } from '@/components/json-ld/faq-page'
import { Link } from '@/components/link'
import GoogleReviewsBanner from '@/components/media/google-reviews-banner'
import { calcReadTime, formatPostDate, type BlogPostMeta } from '@/lib/blog'
import { blogPosts } from '@/lib/blog-posts'
import {
  BOOKING_CTA,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
} from '@/lib/site'
import type { ReactNode } from 'react'

interface BlogPostLayoutProps {
  slug: string
  postMeta: BlogPostMeta
  /** Short summary + bullets shown right under the header, before the body. */
  tldr?: { summary: string; points: string[] }
  /** The post body — plain prose (h2/h3/p/ul), styled via the typography plugin. */
  children: ReactNode
  faqs?: Array<{ question: string; answer: string }>
  relatedPosts?: Array<{ title: string; href: string }>
}

export function BlogPostLayout({
  slug,
  postMeta,
  tldr,
  children,
  faqs,
  relatedPosts,
}: BlogPostLayoutProps) {
  const { title, description, date, updated, category, ogImage } = postMeta
  const readTime = calcReadTime(slug)
  // Queued posts can be listed here early; they show once they're published.
  const visibleRelatedPosts = relatedPosts?.filter(
    ({ href }) =>
      !href.startsWith('/blog/') || blogPosts[href.slice('/blog/'.length)],
  )

  return (
    <div className="blog-page">
      <BlogPostingJsonLd
        title={title}
        description={description}
        date={date}
        updated={updated}
        slug={slug}
        ogImage={ogImage}
        category={category}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: title, path: `/blog/${slug}` },
        ]}
      />

      <article className="blog-article bg-light py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-[44rem]">
            <div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-small font-semibold text-accent-deep hover:underline"
              >
                <span aria-hidden="true">←</span> Back to blog
              </Link>
            </div>

            <header className="mt-8">
              <span className="inline-block rounded bg-cream-100 px-3 py-1.5 text-small font-semibold uppercase tracking-wide text-secondary-700">
                {category}
              </span>
              <h1 className="mt-6 text-accent font-medium text-primary">
                {title}
              </h1>
              <p className="mt-4 text-lead text-primary-500">{description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-cream-200 pt-6 text-small text-primary-500">
                <span className="font-medium text-primary">Jamie Dulyk</span>
                <span aria-hidden="true">·</span>
                <time dateTime={date}>{formatPostDate(date)}</time>
                {updated && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      Updated{' '}
                      <time dateTime={updated}>{formatPostDate(updated)}</time>
                    </span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>{readTime}</span>
              </div>
            </header>

            {tldr && (
              <aside className="mt-10 rounded-2xl bg-cream-100 p-6 ring-1 ring-cream-200">
                <div className="text-small font-semibold uppercase tracking-wide text-secondary-700">
                  TL;DR
                </div>
                <p className="mt-2 text-body text-primary">{tldr.summary}</p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-small text-primary-600">
                  {tldr.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </aside>
            )}

            <div className="prose prose-blog mt-12 max-w-none prose-headings:text-primary prose-p:my-4 prose-a:font-semibold prose-a:text-accent-deep prose-a:no-underline hover:prose-a:underline prose-strong:text-primary prose-ol:my-4 prose-ol:pl-10 prose-ul:my-4 prose-ul:pl-10 prose-li:my-1">
              {children}
            </div>

            {faqs && faqs.length > 0 && (
              <section
                aria-labelledby="faq-heading"
                className="prose prose-blog mt-12 max-w-none prose-headings:text-primary prose-p:my-3"
              >
                <FaqPageJsonLd faqs={faqs} />
                <h2 id="faq-heading">Frequently asked questions</h2>
                {faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3>{faq.question}</h3>
                    <p>{faq.answer}</p>
                  </div>
                ))}
              </section>
            )}

            {visibleRelatedPosts && visibleRelatedPosts.length > 0 && (
              <section className="mt-16 rounded-2xl bg-cream-100 p-6 ring-1 ring-cream-200">
                <div className="text-small font-semibold uppercase tracking-wide text-secondary-700">
                  Keep reading
                </div>
                <ul className="mt-4 space-y-2">
                  {visibleRelatedPosts.map((post) => (
                    <li key={post.href}>
                      <Link
                        href={post.href}
                        className="font-medium text-primary hover:text-accent-deep hover:underline"
                      >
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <p className="mt-16 text-center text-small text-primary-500">
              This post is for general information and isn&apos;t a substitute
              for an in-person consultation.
            </p>
          </div>
        </Container>
      </article>

      <GoogleReviewsBanner
        rating={GOOGLE_RATING}
        reviewCount={GOOGLE_REVIEW_COUNT}
        reviewsUrl={GOOGLE_REVIEWS_URL}
        bgVariant="primary"
        cta={BOOKING_CTA}
      />

      <Footer />
    </div>
  )
}
