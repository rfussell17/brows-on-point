import type { ServiceData } from '@/components/services/service-data'

/**
 * Extracts a plain numeric value from a price string like "$275" or
 * "From $70". Returns null for non-numeric prices like "Ask in-studio" or
 * "Ask at your consultation" — schema.org's Offer.price needs a real number,
 * so those are simply omitted from structured data rather than guessed at.
 */
export function parsePrice(price: string): number | null {
  const match = price.match(/\$([\d,]+(?:\.\d+)?)/)
  if (!match) return null
  return Number(match[1].replace(/,/g, ''))
}

/**
 * Builds this service's `offers`: a single Offer for a flat-priced service,
 * or an AggregateOffer spanning the price range for a service with several
 * named options (e.g. Lash Lift's Keratin/BOMB/Korean tiers). Options priced
 * "Ask at your consultation" etc. aren't numeric and are simply excluded
 * rather than guessed at; if that leaves nothing priced, omit offers.
 */
export function buildOffers(data: ServiceData) {
  if (data.serviceOptions) {
    const values = data.serviceOptions
      .map((o) => (typeof o.price === 'string' ? parsePrice(o.price) : null))
      .filter((v): v is number => v !== null)
    if (values.length === 0) return undefined
    if (values.length === 1) {
      return { '@type': 'Offer', price: values[0], priceCurrency: 'CAD' }
    }
    return {
      '@type': 'AggregateOffer',
      lowPrice: Math.min(...values),
      highPrice: Math.max(...values),
      offerCount: values.length,
      priceCurrency: 'CAD',
    }
  }

  if (typeof data.price === 'string') {
    const value = parsePrice(data.price)
    if (value !== null) {
      return { '@type': 'Offer', price: value, priceCurrency: 'CAD' }
    }
  }

  return undefined
}
