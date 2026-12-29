/**
 * The one place business facts live. Schema, the contact page and llms.txt
 * all read from here, so a fact changes in one spot. Every value traces to a
 * row in the Facts Master (Drive: 00 Company Brain / 01 Facts); IDs in the
 * comments. Unconfirmed facts are marked VERIFY and stay out of live copy.
 */
import {
  BUSINESS_ADDRESS,
  BUSINESS_EMAIL,
  BUSINESS_PHONE,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  SITE_URL,
} from '@/lib/site'

export const BUSINESS = {
  name: 'Brows on Point', // F001
  owner: 'Jamie Dulyk', // F002
  foundingYear: '2016', // F011
  url: SITE_URL, // F003
  /** Entity sentence, reused word for word in listings and llms.txt (High-impact facts row 2). */
  entitySentence:
    'Brows on Point is a lash, brow, permanent makeup and teeth whitening studio run by Jamie Dulyk in West Kelowna, BC, serving Kelowna and the Okanagan.',
  address: {
    street: '3344 Sundance Drive', // F004
    locality: 'West Kelowna',
    region: 'BC',
    country: 'CA',
    postalCode: 'V4T 1S5', // Jamie, 2026-12-19 (resolves C007)
    full: BUSINESS_ADDRESS,
  },
  phone: BUSINESS_PHONE, // F006, confirmed by Jamie 2026-12-19
  email: BUSINESS_EMAIL, // F007
  /** Wikidata IDs for the towns served (F005, intake). */
  areaServed: [
    { name: 'West Kelowna', wikidata: 'Q5958093' },
    { name: 'Kelowna', wikidata: 'Q232226' },
    { name: 'Peachland', wikidata: 'Q1718869' },
    { name: 'Lake Country', wikidata: 'Q1711455' },
  ],
  paymentAccepted: ['Cash', 'Debit Card', 'Credit Card', 'E-transfer'], // F018
  rating: { value: GOOGLE_RATING, count: GOOGLE_REVIEW_COUNT }, // F010
  /**
   * Jamie's usual hours (Jamie 2026-12-28, F008). They change from week to
   * week, so always say "usually" and point to the booking page. They stay out
   * of schema while the Google profile is set to "Open with no main hours".
   */
  hours:
    'By appointment, usually Tuesday to Saturday, 9 am to 1 pm and 5 pm to 9 pm. Hours vary from week to week, and the booking page shows the times that are open.',
  /** Public profiles, checked 2026-12-27. Instagram is the one the Facebook page links to. */
  profiles: {
    facebook: 'https://www.facebook.com/Browsonpointkelowna',
    instagram: 'https://www.instagram.com/browsonpoint_kelowna/',
    google: 'https://www.google.com/maps?cid=3823344004946005325',
  },
  /** Said plainly so search engines and AI answers stop guessing (F033). */
  notOffered: [
    'eyebrow threading',
    'brow lamination',
    'nano brows',
    'ombré brows',
    'lip blush or lip tattooing',
    'laser tattoo removal',
    'eyelash extensions',
    'permanent makeup training',
  ],
} as const

export const WEBSITE_ID = `${SITE_URL}/#website`
export const PERSON_ID = `${SITE_URL}/#jamie`

/**
 * Wikidata topics per service slug, for Service.serviceType / sameAs.
 * Looked up on wikidata.org 2026-12-20.
 */
export const SERVICE_TOPICS: Record<
  string,
  { name: string; wikidata: string }[]
> = {
  microblading: [{ name: 'microblading', wikidata: 'Q24175357' }],
  'powder-brows': [{ name: 'permanent make-up', wikidata: 'Q268052' }],
  'permanent-eyeliner': [
    { name: 'permanent make-up', wikidata: 'Q268052' },
    { name: 'eyeliner', wikidata: 'Q8243409' },
  ],
  'saline-tattoo-removal': [{ name: 'tattoo removal', wikidata: 'Q3045287' }],
  'lash-lift-and-tint': [{ name: 'eyelash perm', wikidata: 'Q5422768' }],
  'lash-tinting': [{ name: 'eyelashes', wikidata: 'Q160108' }],
  'brow-tint-and-shape': [{ name: 'eyebrow', wikidata: 'Q43748' }],
  'teeth-whitening': [{ name: 'tooth bleaching', wikidata: 'Q143458' }],
  'sensitive-teeth-whitening': [
    { name: 'tooth bleaching', wikidata: 'Q143458' },
  ],
  'tooth-gems': [{ name: 'tooth jewellery', wikidata: 'Q143927' }],
}

export const wikidataUrl = (id: string) => `https://www.wikidata.org/wiki/${id}`

export const AREA_SERVED_SCHEMA = BUSINESS.areaServed.map((a) => ({
  '@type': 'City',
  name: a.name,
  sameAs: wikidataUrl(a.wikidata),
}))
