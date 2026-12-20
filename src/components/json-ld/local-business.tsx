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
import { parsePrice } from '@/lib/schema'
import { BUSINESS_ID, SITE_URL } from '@/lib/site'

// Q40 — Monday–Saturday 9am–9pm, closed Sunday.
const OPENING_HOURS = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    opens: '09:00',
    closes: '21:00',
  },
]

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
 * shown here can never drift from what's on the page. Multi-tier services
 * (e.g. Lash Lift's Keratin/BOMB/Korean options) use their lowest listed
 * price, matching the "From $X" framing already used on those pages.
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

function cheapestPrice(data: ServiceData): number | null {
  if (data.serviceOptions) {
    const values = data.serviceOptions
      .map((o) => (typeof o.price === 'string' ? parsePrice(o.price) : null))
      .filter((v): v is number => v !== null)
    return values.length > 0 ? Math.min(...values) : null
  }
  return typeof data.price === 'string' ? parsePrice(data.price) : null
}

const OFFER_CATALOG = {
  '@type': 'OfferCatalog',
  name: 'Services',
  itemListElement: ALL_SERVICES.map((service) => {
    const price = cheapestPrice(service)
    return {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        url: `${SITE_URL}/${service.slug}`,
      },
      ...(price !== null && { price, priceCurrency: 'CAD' }),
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
    openingHoursSpecification: OPENING_HOURS,
    sameAs: [...BUSINESS.sameAs],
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
