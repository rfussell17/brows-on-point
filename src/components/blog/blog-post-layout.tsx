import { Container } from '@/components/container'
import FAQSection from '@/components/faq-section'
import { Footer } from '@/components/footer'
import { BlogPostingJsonLd } from '@/components/json-ld/blog-posting'
import { BreadcrumbJsonLd } from '@/components/json-ld/breadcrumb'
import { Link } from '@/components/link'
import GoogleReviewsBanner from '@/components/media/google-reviews-banner'
import { calcReadTime, formatPostDate, type BlogPostMeta } from '@/lib/blog'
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
  const { title, description, date, category, ogImage } = postMeta
  const readTime = calcReadTime(slug)

  return (
    <div className="blog-page">
      <BlogPostingJsonLd
        title={title}
        description={description}
        date={date}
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
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-[42rem]">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-small font-semibold text-secondary-600 hover:text-secondary-700"
              >
                <span aria-hidden="true">←</span> Back to blog
              </Link>
            </div>

            <header className="mx-auto mt-8 max-w-[42rem]">
              <span className="inline-block rounded bg-secondary-100 px-3 py-1.5 text-small font-semibold uppercase tracking-wide text-secondary-700">
                {category}
              </span>
              <h1 className="mt-6 text-accent font-medium text-primary">
                {title}
              </h1>
              <p className="mt-4 text-lead text-gray-600">{description}</p>
              <div className="mt-6 flex items-center gap-3 border-t border-primary-100 pt-6 text-small text-gray-500">
                <span className="font-medium text-primary">Jamie Dulyk</span>
                <span aria-hidden="true">·</span>
                <time dateTime={date}>{formatPostDate(date)}</time>
                <span aria-hidden="true">·</span>
                <span>{readTime}</span>
              </div>
            </header>

            {tldr && (
              <aside className="mx-auto mt-10 max-w-[42rem] rounded-2xl bg-primary-50 p-6 ring-1 ring-primary-100">
                <div className="text-small font-semibold uppercase tracking-wide text-secondary-600">
                  TL;DR
                </div>
                <p className="mt-2 text-body text-primary">{tldr.summary}</p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-small text-gray-600">
                  {tldr.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </aside>
            )}

            <div className="prose prose-blog mt-12 max-w-none prose-headings:text-primary prose-p:my-4 prose-a:font-semibold prose-a:text-secondary-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-primary prose-ol:my-4 prose-ol:pl-8 prose-ul:my-4 prose-ul:pl-8 prose-li:my-1 [&>*:not(.wide)]:mx-auto [&>*:not(.wide)]:max-w-[42rem]">
              {children}
            </div>

            {relatedPosts && relatedPosts.length > 0 && (
              <section className="mx-auto mt-16 max-w-[42rem] rounded-2xl bg-primary-50 p-6 ring-1 ring-primary-100">
                <div className="text-small font-semibold uppercase tracking-wide text-secondary-600">
                  Keep reading
                </div>
                <ul className="mt-4 space-y-2">
                  {relatedPosts.map((post) => (
                    <li key={post.href}>
                      <Link
                        href={post.href}
                        className="font-medium text-primary hover:text-secondary-600 hover:underline"
                      >
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <p className="mx-auto mt-16 max-w-[42rem] text-center text-small text-gray-400">
              This post is for general information and isn&apos;t a substitute
              for an in-person consultation.
            </p>
          </div>
        </Container>
      </article>

      {faqs && faqs.length > 0 && (
        <FAQSection faqs={faqs} bgVariant="primary" />
      )}

      <GoogleReviewsBanner
        rating={GOOGLE_RATING}
        reviewCount={GOOGLE_REVIEW_COUNT}
        reviewsUrl={GOOGLE_REVIEWS_URL}
        bgVariant={faqs && faqs.length > 0 ? 'primary-950' : 'primary'}
        cta={BOOKING_CTA}
      />

      <Footer />
    </div>
  )
}
