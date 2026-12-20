// Production domain: the same one the pre-migration site used, so existing
// rankings and backlinks carry over. Google indexed the www host.
export const SITE_URL = 'https://www.browsonpointkelowna.com'

export const ACUITY_URL = 'https://app.acuityscheduling.com/schedule/80157a74'

/** Where every "Contact Me" link points: the form at the top of the contact page. */
export const CONTACT_FORM_URL = '/contact#contact-form'

// Sourced directly from live Acuity service descriptions (Jamie's own text,
// repeated across many appointment types), not the questionnaire. No postal
// code appears anywhere in that source, so none is invented here.
export const BUSINESS_ADDRESS = '3344 Sundance Drive, West Kelowna, BC V4T 1S5'

// Sourced from the old live site (browsonpointkelowna.com/services), which
// lists both directly. Not in the questionnaire, but not contradicted by it
// either — nothing else claims a different number.
export const BUSINESS_PHONE = '(250) 801-6864'
export const BUSINESS_EMAIL = 'Browsonpointkelowna@gmail.com'

export const GOOGLE_RATING = 4.9
// Business Profile showed 144 on 2026-12-19 (Facts Master C011).
export const GOOGLE_REVIEW_COUNT = 144
export const GOOGLE_REVIEWS_URL = 'https://share.google/I3DmUVnWFhe0tZRgt'

// Shared copy for the "book now" CTA that appears standalone (in the combined
// reviews/CTA/map banner) on every page that isn't the homepage.
export const BOOKING_CTA = {
  title: 'Book your appointment today',
  subtitle:
    "West Kelowna's trusted studio for lash lifts, teeth whitening, lash/brow tints and permanent makeup.",
  buttonText: 'Book your Appointment',
  buttonHref: ACUITY_URL,
}

/**
 * A page's own `openGraph` object replaces the layout's entirely (Next.js
 * doesn't deep-merge it — title/description alone still fall back to the
 * page's top-level metadata, but siteName/type do not), so every page needs
 * to repeat them here rather than just supplying `images`. `url` is the
 * page's own path (og:url); the layout's fallback leaves it out so pages
 * without their own openGraph don't all claim the homepage URL.
 */
export function ogMeta(path: string, alt: string, url?: string) {
  return {
    type: 'website' as const,
    siteName: 'Brows on Point',
    ...(url && { url }),
    images: [{ url: path, width: 1200, height: 630, alt }],
  }
}

/** The sitewide LocalBusiness's @id, so other schema can point at it instead of describing a second, address-less business. */
export const BUSINESS_ID = `${SITE_URL}/#business`

/** Reference to the sitewide LocalBusiness for `provider`/`worksFor` fields. */
export const BUSINESS_REF = {
  '@type': 'Organization',
  '@id': BUSINESS_ID,
  name: 'Brows on Point',
  url: SITE_URL,
}
