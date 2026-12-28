import { altFor } from '@/lib/image-alt'
import { ACUITY_URL, CONTACT_FORM_URL } from '@/lib/site'
import { TOUCH_UP_NOTE, TOUCH_UPS_PATH } from '@/lib/touch-ups'
import {
  ClockIcon,
  CurrencyDollarIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Container } from '../container'

interface ServiceHomeProps {
  title: string
  eyebrow?: string
  descriptionText: string | ReactNode
  duration?: string
  results?: string | ReactNode
  price?: string | ReactNode
  touchUpsSeparate?: boolean
  /** The one photo shown beside the intro; without one the header is text only. */
  image?: string
  testimonial?: {
    quote: string
    author: string
  }
  bookingUrl?: string
  learnMoreUrl?: string
  learnMoreLabel?: string
  bookingLabel?: string
}

const stats = [
  { key: 'duration', label: 'Duration', icon: ClockIcon },
  { key: 'results', label: 'Results', icon: SparklesIcon },
  { key: 'price', label: 'Price', icon: CurrencyDollarIcon },
] as const

export default function ServiceHome({
  title,
  eyebrow,
  descriptionText,
  duration,
  results,
  price,
  touchUpsSeparate,
  image,
  testimonial,
  bookingUrl = ACUITY_URL,
  learnMoreUrl = '/services',
  learnMoreLabel = 'All Services',
  bookingLabel = 'Book Your Appointment',
}: ServiceHomeProps) {
  const values: Record<(typeof stats)[number]['key'], string | ReactNode> = {
    duration,
    results,
    price,
  }

  return (
    <div className="overflow-hidden bg-primary py-28 sm:py-36">
      <Container>
        <div
          className={`mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:items-start ${image ? 'lg:max-w-none lg:grid-cols-2' : ''}`}
        >
          <div className="lg:pr-4 lg:pt-4">
            <div className="lg:max-w-lg">
              {eyebrow && (
                <span className="inline-block rounded-full bg-secondary-900 px-3 py-1 text-small font-semibold tracking-wider text-secondary-200">
                  {eyebrow}
                </span>
              )}
              <h1 className="mb-8 mt-2 text-display text-light">{title}</h1>
              <p className="mt-6 text-body text-gray-100">{descriptionText}</p>

              {(duration || results || price) && (
                <dl className="mt-8 grid grid-cols-3 gap-2 rounded-2xl bg-light p-6 shadow-sm">
                  {stats.map(({ key, label, icon: Icon }) => (
                    <div key={key}>
                      <dt className="flex items-center gap-1.5 text-small font-semibold text-gray-500">
                        <Icon
                          className="h-4 w-4 text-secondary"
                          aria-hidden="true"
                        />
                        {label}
                      </dt>
                      <dd className="mt-1 text-body font-semibold text-primary">
                        {values[key]}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {touchUpsSeparate && (
                <p className="mt-4 text-body text-gray-100">
                  {TOUCH_UP_NOTE}{' '}
                  <Link
                    href={TOUCH_UPS_PATH}
                    className="font-semibold text-light underline decoration-secondary-500 underline-offset-4"
                  >
                    See touch-up prices
                  </Link>
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-x-3.5 gap-y-3">
                <Link
                  href={bookingUrl}
                  className="inline-flex rounded-md bg-accent px-3.5 py-2.5 text-body font-semibold text-accent-ink shadow-sm hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light"
                >
                  {bookingLabel}
                </Link>

                <Link
                  href={learnMoreUrl}
                  className="text-body font-semibold text-light"
                >
                  {learnMoreLabel} <span aria-hidden="true">→</span>
                </Link>
              </div>
              <Link
                href={CONTACT_FORM_URL}
                className="mt-6 inline-flex items-center gap-1 text-body font-semibold text-secondary-300 hover:text-light"
              >
                Have a question? Contact Me <span aria-hidden="true">→</span>
              </Link>

              {testimonial && (
                <figure className="mt-16 border-l border-light/30 pl-8 text-gray-100">
                  <blockquote className="text-lead">
                    <p>{testimonial.quote}</p>
                  </blockquote>
                  <figcaption className="mt-6 flex gap-x-4 text-body">
                    <div>
                      <span className="font-fancy text-lead text-light">
                        {testimonial.author}
                      </span>
                    </div>
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
          {image && (
            <div className="relative aspect-square w-full max-w-full overflow-hidden rounded-2xl bg-light shadow-xl">
              <Image
                fill
                priority
                src={image}
                alt={altFor(image, title)}
                sizes="(min-width: 1024px) 50vw, 100vw"
                quality={85}
                className="object-cover"
              />
            </div>
          )}
        </div>
      </Container>
    </div>
  )
}
