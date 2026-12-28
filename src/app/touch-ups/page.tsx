import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { BreadcrumbJsonLd } from '@/components/json-ld/breadcrumb'
import { Link } from '@/components/link'
import GoogleReviewsBanner from '@/components/media/google-reviews-banner'
import { TouchUpList } from '@/components/services/touch-up-list'
import {
  ACUITY_URL,
  BOOKING_CTA,
  CONTACT_FORM_URL,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
  ogMeta,
} from '@/lib/site'
import {
  COLOUR_BOOST_NOTES,
  FIRST_TOUCH_UP_NOTE,
  TOUCH_UP_NOTE,
  TOUCH_UPS_PATH,
  touchUpGroups,
} from '@/lib/touch-ups'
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
            <p className="mt-4 text-body text-gray-100">
              {FIRST_TOUCH_UP_NOTE}
            </p>
          </div>
        </Container>
      </div>

      <div className="bg-primary-950 py-24 ring-1 ring-inset ring-secondary-700 sm:py-32">
        <Container>
          <div className="mx-auto max-w-2xl space-y-16">
            {touchUpGroups.map((group) => (
              <section key={group.heading}>
                <h2 className="text-heading text-light">{group.heading}</h2>
                <TouchUpList items={group.items} />
                {group.heading === 'Brows' && (
                  <div className="mt-10">
                    <h3 className="text-lead text-light">
                      How Colour Boosts Work
                    </h3>
                    {COLOUR_BOOST_NOTES.map((note) => (
                      <p key={note} className="mt-4 text-body text-gray-100">
                        {note}
                      </p>
                    ))}
                  </div>
                )}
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
