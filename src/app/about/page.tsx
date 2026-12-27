import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { BreadcrumbJsonLd } from '@/components/json-ld/breadcrumb'
import { PersonJsonLd } from '@/components/json-ld/person'
import GoogleReviewsBanner from '@/components/media/google-reviews-banner'
import {
  BOOKING_CTA,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
  ogMeta,
} from '@/lib/site'
import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'About Jamie & Brows on Point',
  description:
    'Meet Jamie of Brows on Point. Lash lifts are the specialty, with natural-looking brows and permanent makeup, for Kelowna and West Kelowna since 2016.',
  alternates: { canonical: '/about' },
  openGraph: ogMeta(
    '/og/about-og_brows-on-point.jpg',
    'About Brows on Point',
    '/about',
  ),
}

const stats = [
  { label: 'Serving Kelowna & West Kelowna', value: 'Since 2016' },
  { label: 'Certifications', value: '10' },
  {
    label: `From ${GOOGLE_REVIEW_COUNT} Google reviews`,
    value: `${GOOGLE_RATING} stars`,
  },
]

const certifications = [
  'Microblading Training Program',
  'Advanced Microblading Training Program',
  'Permanent Makeup Technician Training',
  'Hypertonic Saline Tattoo & Permanent Makeup Removal',
  'Lash Lift and Tint Training Program',
  'Fluffy Brow Latex Workshop',
  'Classic Brow Pattern Workshop',
  'Korean Lash Lift Technician Course',
  'Radio Frequency (RF) Facial Training',
  'Skin Anatomy Workshop',
]

export default function AboutPage() {
  return (
    <div>
      <PersonJsonLd credentials={certifications} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />
      <main>
        {/* Hero */}
        <div className="bg-primary py-28 sm:py-36">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-display text-light">About Brows on Point</h1>
              <p className="mt-8 text-gray-100">
                I&apos;m Jamie. Lash lifts are my specialty, and I&apos;ve been
                doing lashes, brows and permanent makeup in West Kelowna since
                2016. I listen first, explain each step, and aim for results
                that still look like you.
              </p>
            </div>
          </Container>
        </div>

        {/* Story + image */}
        <div className="bg-primary-950 py-24 ring-1 ring-inset ring-secondary-700 sm:py-32">
          <Container>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
              <div>
                <h2 className="text-heading text-light">My Story</h2>
                <div className="mt-6 space-y-6 text-body text-gray-100">
                  <p>
                    I started Brows on Point with a simple goal: to make premium
                    aesthetic treatments accessible to everyone. As a mother of
                    two young children, and an entrepreneur who built this
                    business from the bottom up, I know how much good it does to
                    take an hour for yourself and leave feeling like the best
                    version of you.
                  </p>
                  <p>
                    My approach to permanent makeup artistry emphasizes
                    natural-looking results that enhance your unique features.
                    Whether it&apos;s creating soft, feathered brows through
                    microblading or designing subtle permanent eyeliner, every
                    treatment is tailored to complement your natural beauty and
                    to fade softly over time.
                  </p>
                </div>
              </div>
              <Image
                alt="Jamie doing a permanent makeup brow treatment at the Brows on Point studio in West Kelowna"
                src="/about/about-jamie-working-04.jpg"
                width={1500}
                height={2000}
                quality={85}
                className="aspect-square w-full rounded-2xl object-cover shadow-xl"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>

            {/* Stats */}
            <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="rounded-lg bg-primary-800 p-6 text-center ring-1 ring-secondary-700 transition-colors hover:bg-primary-700 hover:ring-secondary-500"
                >
                  <dd className="text-accent font-semibold text-light">
                    {stat.value}
                  </dd>
                  <dt className="mt-1 text-body text-light/70">{stat.label}</dt>
                </div>
              ))}
            </div>
          </Container>
        </div>

        {/* Certifications */}
        <div className="bg-primary py-28 sm:py-36">
          <Container>
            <div className="mx-auto flex max-w-2xl flex-col gap-14 lg:mx-0 lg:max-w-none lg:flex-row lg:items-center lg:gap-24">
              <Image
                alt="Jamie working on a client’s brows at Brows on Point"
                width={1620}
                height={2160}
                src="/about/about-jamie-working-05.jpg"
                quality={85}
                className="h-96 w-full flex-none rounded-2xl object-cover shadow-xl lg:aspect-square lg:h-auto lg:max-w-sm"
                sizes="(min-width: 1024px) 384px, 100vw"
              />
              <div className="w-full flex-auto">
                <h2 className="text-heading text-light">Certifications</h2>
                <div className="mt-6 rounded-lg bg-primary-800 p-6 ring-1 ring-secondary-700">
                  <ul className="grid grid-cols-1 gap-x-8 gap-y-2 text-body text-gray-100 sm:grid-cols-2">
                    {certifications.map((cert) => (
                      <li key={cert} className="ml-6 list-disc">
                        {cert}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </main>

      <GoogleReviewsBanner
        rating={GOOGLE_RATING}
        reviewCount={GOOGLE_REVIEW_COUNT}
        reviewsUrl={GOOGLE_REVIEWS_URL}
        bgVariant="primary-950"
        cta={BOOKING_CTA}
      />

      <Footer />
    </div>
  )
}
