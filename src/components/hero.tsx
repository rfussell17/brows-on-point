import {
  ACUITY_URL,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
} from '@/lib/site'
import { StarIcon } from '@heroicons/react/24/solid'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

interface HeroProps {
  bgVariant?: 'light' | 'primary' | 'primary-950'
}

const Hero: React.FC<HeroProps> = ({ bgVariant = 'light' }) => {
  const isDark = bgVariant !== 'light'
  const bgClass =
    bgVariant === 'primary-950'
      ? 'bg-primary-950 ring-1 ring-inset ring-secondary-700'
      : bgVariant === 'primary'
        ? 'bg-primary'
        : 'bg-light'

  return (
    <div className={`relative min-h-[90vh] ${bgClass}`}>
      <div className="mx-auto max-w-7xl">
        <div className="relative z-10 flex min-h-[80vh] flex-col justify-center lg:w-full lg:max-w-2xl">
          <div className="relative px-6 py-16 sm:py-20 lg:px-8 lg:py-0 lg:pr-0">
            <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl">
              <div className="hidden sm:mb-8 sm:flex">
                <div className="relative inline-block rounded-full bg-secondary-900 px-3 py-1 text-small tracking-wider text-secondary-200">
                  Lash, Brow &amp; Permanent Makeup in West Kelowna
                </div>
              </div>
              <h1 className="sr-only">
                Brows on Point: Lash, Brow &amp; Permanent Makeup Studio in West
                Kelowna
              </h1>
              {isDark ? (
                <Image
                  src="/brand/brand-logo-white-transparent-01.png"
                  alt="Brows on Point"
                  width={420}
                  height={180}
                  priority
                />
              ) : (
                <Image
                  src="/brand/brand-logo-black-transparent-01.png"
                  alt="Brows on Point"
                  width={420}
                  height={180}
                  className="mix-blend-multiply"
                  priority
                />
              )}
              <p
                className={`mt-6 text-balance font-[family-name:var(--font-blog-heading),Georgia,serif] text-quote font-medium ${isDark ? 'text-light' : 'text-primary'}`}
              >
                Lash lifts and natural-looking brows, by Jamie since 2016
              </p>
              <p
                className={`mt-4 text-body ${isDark ? 'text-gray-100' : 'text-gray-600'}`}
              >
                Lash lifts are my specialty: Keratin, Korean or my signature
                BOMB lift. I also do brow tinting, microblading, powder brows,
                permanent eyeliner and teeth whitening at my West Kelowna
                studio. I&apos;ll walk you through every step, so you feel
                comfortable from start to finish.
              </p>
              <Link
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 inline-flex items-center gap-x-2 text-body font-semibold ${isDark ? 'text-light' : 'text-primary'}`}
              >
                <StarIcon
                  className={`h-5 w-5 ${isDark ? 'text-secondary-300' : 'text-secondary-500'}`}
                  aria-hidden="true"
                />
                {GOOGLE_RATING.toFixed(1)} from {GOOGLE_REVIEW_COUNT} Google
                reviews
              </Link>
              <div className="mt-8 flex items-center gap-x-6">
                <Link
                  href={ACUITY_URL}
                  className={
                    isDark
                      ? 'rounded-md bg-accent px-3.5 py-2.5 text-body font-semibold text-accent-ink shadow-sm hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light'
                      : 'hover:opacity-90 rounded-md bg-primary px-3.5 py-2.5 text-body font-semibold text-light shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
                  }
                >
                  Book Now
                </Link>
                <Link
                  href="/services"
                  className={`text-body font-semibold ${isDark ? 'text-light' : 'text-primary'}`}
                >
                  All Services <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 lg:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]">
        <Image
          alt="Jamie doing a permanent makeup brow treatment at the Brows on Point studio in West Kelowna"
          width={1500}
          height={2000}
          src="/about/about-jamie-working-04.jpg"
          quality={85}
          priority
          className="aspect-[3/2] object-cover lg:aspect-auto lg:h-full lg:w-full"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
    </div>
  )
}

export default Hero
