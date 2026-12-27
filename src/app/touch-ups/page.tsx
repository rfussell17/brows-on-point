import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { BreadcrumbJsonLd } from '@/components/json-ld/breadcrumb'
import { Link } from '@/components/link'
import GoogleReviewsBanner from '@/components/media/google-reviews-banner'
import {
  ACUITY_URL,
  BOOKING_CTA,
  CONTACT_FORM_URL,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
  ogMeta,
} from '@/lib/site'
import { TOUCH_UP_NOTE, TOUCH_UPS_PATH, touchUpGroups } from '@/lib/touch-ups'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Permanent Makeup Touch-Up Prices in Kelowna',
  description:
    'Touch-up prices for microblading, powder brows and permanent eyeliner at Brows on Point in West Kelowna. Touch-ups are booked and priced separately.',
  alternates: { canonical: TOUCH_UPS_PATH },
  openGraph: ogMeta(
    '/og/permanent-makeup-og_brows-on-point.jpg',
    'Permanent Makeup Touch-Ups',
    TOUCH_UPS_PATH,
  ),
}

export default function TouchUpsPage() {
  return (
    <div>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Touch-Ups', path: TOUCH_UPS_PATH },
        ]}
      />
      <div className="bg-primary py-28 sm:py-36">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-display text-light">
              Permanent Makeup{' '}
              <span className="whitespace-nowrap">Touch-Ups</span>
            </h1>
            <p className="mt-8 text-lead text-gray-100">{TOUCH_UP_NOTE}</p>
          </div>
        </Container>
      </div>

      <div className="bg-primary-950 py-24 ring-1 ring-inset ring-secondary-700 sm:py-32">
        <Container>
          <div className="mx-auto max-w-2xl space-y-16">
            {touchUpGroups.map((group) => (
              <section key={group.heading}>
                <h2 className="text-heading text-light">{group.heading}</h2>
                <dl className="mt-6 divide-y divide-secondary-700 border-y border-secondary-700">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-baseline justify-between gap-6 py-5"
                    >
                      <dt className="text-body font-semibold text-light">
                        {item.name}
                        {item.detail && (
                          <span className="mt-1 block font-normal text-light/70">
                            {item.detail}
                          </span>
                        )}
                      </dt>
                      <dd className="text-lead text-light">{item.price}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={ACUITY_URL}
                className="inline-flex rounded-md bg-accent px-3.5 py-2.5 text-body font-semibold text-accent-ink shadow-sm hover:bg-accent-hover"
              >
                Book Your Touch-Up
              </Link>
              <Link
                href={CONTACT_FORM_URL}
                className="text-body font-semibold text-secondary-300 hover:text-light"
              >
                Not sure which one you need? Ask me{' '}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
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
