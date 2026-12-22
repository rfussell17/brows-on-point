import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { BreadcrumbJsonLd } from '@/components/json-ld/breadcrumb'
import { CourseJsonLd } from '@/components/json-ld/course'
import { Link } from '@/components/link'
import GoogleReviewsBanner from '@/components/media/google-reviews-banner'
import {
  ACUITY_URL,
  BOOKING_CTA,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
  ogMeta,
} from '@/lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lash Lift & Teeth Whitening Training',
  description:
    'Train with Brows on Point in West Kelowna. Hands-on lash lift and teeth whitening training courses for aspiring beauty professionals.',
  alternates: { canonical: '/training' },
  openGraph: ogMeta(
    '/og/training-og_brows-on-point.jpg',
    'Lash Lift & Teeth Whitening Training',
    '/training',
  ),
}

const courses = [
  {
    name: 'Lash Lift Training',
    price: '$500',
    description:
      'Hands-on training in lash lift techniques, covering consultation, application (with 2 live models), and aftercare. Course comes with full kit (30 applications) and certificate.',
  },
  {
    name: 'Teeth Whitening Training',
    price: '$550',
    description:
      'Hands-on training in professional in-office teeth whitening, covering consultation, application (with 2 live models), and aftercare. Comes with full kit + light + certificate.',
  },
]

export default function TrainingPage() {
  return (
    <div>
      <CourseJsonLd courses={courses} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Training', path: '/training' },
        ]}
      />
      <div className="bg-primary px-6 py-28 sm:py-36 lg:px-8">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-display text-light">
              Lash Lift & Teeth Whitening Training
            </h1>
            <p className="mt-6 text-lead text-gray-100">
              Brows on Point offers hands-on training in two techniques: lash
              lift, and teeth whitening.
            </p>
          </div>
        </Container>
      </div>

      <div className="bg-primary-950 px-6 py-24 ring-1 ring-inset ring-secondary-700 sm:py-32 lg:px-8">
        <Container>
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-10 sm:grid-cols-2">
            {courses.map((course) => (
              <div
                key={course.name}
                className="rounded-2xl bg-primary-800 p-8 ring-1 ring-secondary-700"
              >
                <h2 className="text-lead text-light">{course.name}</h2>
                <div className="mt-2 text-lead text-light">{course.price}</div>
                <p className="mt-4 whitespace-pre-line text-body text-light/70">
                  {course.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-2xl">
            <h2 className="text-lead text-light">Your Trainer</h2>
            <div className="mt-4 text-body text-gray-100">
              <ul className="list-disc space-y-2 pl-6">
                <li>Microblading Training Program</li>
                <li>Advanced Microblading Training Program</li>
                <li>Permanent Makeup Technician Training</li>
                <li>Hypertonic Saline Tattoo & Permanent Makeup Removal</li>
                <li>Lash Lift and Tint Training Program</li>
                <li>Fluffy Brow Latex Workshop</li>
                <li>Classic Brow Pattern Workshop</li>
                <li>Korean Lash Lift Technician Course</li>
                <li>Radio Frequency (RF) Facial Training</li>
                <li>Skin Anatomy Workshop</li>
              </ul>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-2xl text-center">
            <Link
              href={ACUITY_URL}
              className="inline-flex rounded-md bg-accent px-4 py-2.5 text-body font-semibold text-accent-ink shadow-sm hover:bg-accent-hover"
            >
              Book a Training Course
            </Link>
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
