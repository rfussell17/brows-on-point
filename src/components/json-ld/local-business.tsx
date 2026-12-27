import {
  browTintWaxShapeData,
  lashAndBrowTintingServiceData,
  // lashGrowthSerumServiceData, // hidden for now
  lashServiceData,
  microbladingServiceData,
  permanentEyelinerServiceData,
  powderBrowsServiceData,
  rfSkinTighteningData,
  salineRemovalServiceData,
  sensitiveTeethWhiteningServiceData,
  teethWhiteningServiceData,
  toothGemsServiceData,
  type ServiceData,
} from '@/components/services/service-data'
import {
  AREA_SERVED_SCHEMA,
  BUSINESS,
  PERSON_ID,
  WEBSITE_ID,
} from '@/lib/business'
import { buildOffers } from '@/lib/schema'
import { BUSINESS_ID, SITE_URL } from '@/lib/site'

/**
 * Street-level coordinates for 3344 Sundance Drive, West Kelowna, BC —
 * looked up via OpenStreetMap/Nominatim, which doesn't have an exact
 * civic-number match for this residential address, only the street. That's
 * normal for schema.org's `geo` (it doesn't need rooftop precision) and is
 * more appropriate anyway for a home-based studio than a precise pin.
 */
const GEO = {
  '@type': 'GeoCoordinates',
  latitude: 49.8493236,
  longitude: -119.6071829,
}

/**
 * Every bookable service, for the sitewide OfferCatalog — built from the
 * same service-data.tsx objects each service page already renders, so prices
 * shown here can never drift from what's on the page. Services with several
 * options (e.g. upper, lower or both eyeliner) show their full price range.
 */
const ALL_SERVICES: ServiceData[] = [
  lashServiceData,
  // lashGrowthSerumServiceData, // hidden for now
  lashAndBrowTintingServiceData,
  microbladingServiceData,
  browTintWaxShapeData,
  powderBrowsServiceData,
  salineRemovalServiceData,
  permanentEyelinerServiceData,
  toothGemsServiceData,
  teethWhiteningServiceData,
  sensitiveTeethWhiteningServiceData,
  rfSkinTighteningData,
]

const OFFER_CATALOG = {
  '@type': 'OfferCatalog',
  name: 'Services',
  itemListElement: ALL_SERVICES.map((service) => {
    return {
      '@type': 'Offer',
      ...buildOffers(service),
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        url: `${SITE_URL}/${service.slug}`,
      },
    }
  }),
}

/**
 * Sitewide LocalBusiness structured data. Rendered once, in the root layout.
 *
 * address: sourced from live Acuity service descriptions (Jamie's own text,
 * repeated across many appointment types), not the questionnaire. See
 * BUSINESS_ADDRESS in src/lib/site.ts.
 *
 * telephone/email: found on the old live site (browsonpointkelowna.com),
 * which lists both directly — not in the questionnaire, but not contradicted
 * by it either. See BUSINESS_PHONE/BUSINESS_EMAIL in src/lib/site.ts.
 */
export function LocalBusinessJsonLd() {
  const business: Record<string, unknown> = {
    '@type': ['BeautySalon', 'HealthAndBeautyBusiness'],
    '@id': BUSINESS_ID,
    name: BUSINESS.name,
    description: BUSINESS.entitySentence,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/brand-logo-black-transparent-01.png`,
    image: `${SITE_URL}/about/about-jamie-working-03.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.locality,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country,
    },
    geo: GEO,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    foundingDate: BUSINESS.foundingYear,
    founder: { '@id': PERSON_ID },
    areaServed: AREA_SERVED_SCHEMA,
    priceRange: '$$',
    paymentAccepted: [...BUSINESS.paymentAccepted],
    // No openingHoursSpecification on purpose: hours vary (see BUSINESS.hours).
    hasMap: BUSINESS.profiles.google,
    sameAs: Object.values(BUSINESS.profiles),
    hasOfferCatalog: OFFER_CATALOG,
  }

  const website = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: BUSINESS.name,
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en-CA',
  }

  const person = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: BUSINESS.owner,
    jobTitle: 'Owner, Lash & Brow Artist',
    worksFor: { '@id': BUSINESS_ID },
    url: `${SITE_URL}/about`,
  }

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [business, website, person],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  )
}
