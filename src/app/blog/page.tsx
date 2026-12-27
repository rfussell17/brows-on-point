import { BlogFilter } from '@/components/blog/blog-filter'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { BreadcrumbJsonLd } from '@/components/json-ld/breadcrumb'
import GoogleReviewsBanner from '@/components/media/google-reviews-banner'
import { getPosts } from '@/lib/blog'
import {
  BOOKING_CTA,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
  ogMeta,
} from '@/lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lash, Brow & Permanent Makeup Blog',
  description:
    'Straight answers from Jamie on lash lifts, microblading, powder brows, permanent eyeliner and teeth whitening: how long they last, aftercare and comparisons.',
  alternates: { canonical: '/blog' },
  openGraph: ogMeta('/og/blog-og_brows-on-point.jpg', 'Blog', '/blog'),
}

export default function BlogPage() {
  const posts = getPosts()
  const categories = Array.from(
    new Set(posts.map((post) => post.category)),
  ).sort()

  return (
    <div>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ]}
      />
      <div className="bg-primary py-28 sm:py-36">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-display text-light">Blog</h1>
            <p className="mt-8 text-lead text-gray-100">
              How long things last, what healing looks like, and how to choose.
              Straight answers from my studio, so you know what to expect before
              you book.
            </p>
          </div>
        </Container>
      </div>

      <div className="bg-primary-950 py-24 ring-1 ring-inset ring-secondary-700 sm:py-32">
        <Container>
          {posts.length > 0 ? (
            <BlogFilter posts={posts} categories={categories} />
          ) : (
            <p className="text-center text-body text-light/70">
              No posts yet. Check back soon.
            </p>
          )}
        </Container>
      </div>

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
