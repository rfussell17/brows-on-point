/**
 * Touch-up prices (Facts Master F045 to F053, F063 and F064; checked against the booking page
 * 2026-12-27). Kept out of service-data's serviceOptions on purpose: those feed
 * the "from" prices in schema and llms.txt, and a touch-up isn't a first session.
 */
export const TOUCH_UPS_PATH = '/touch-ups'

export const TOUCH_UP_NOTE =
  "Touch-ups aren't included in the price of your first session. They're booked and priced separately."

export const FIRST_TOUCH_UP_NOTE =
  "Your first touch-up is 6 to 8 weeks after your first session. It's up to you to book it."

export const COLOUR_BOOST_NOTES = [
  "A colour boost is only for after you've had that first 6 to 8 week touch-up. The longer it's been since your last session, the more it costs, because more fading means more work.",
  "After 24 months, you'd book a new full session instead of a colour boost.",
]

interface TouchUp {
  name: string
  detail?: string
  price: string
  /** Slug of the service page this price is shown on. */
  service: 'microblading' | 'powder-brows' | 'permanent-eyeliner'
}

export const touchUpGroups: Array<{ heading: string; items: TouchUp[] }> = [
  {
    heading: 'Brows',
    items: [
      {
        name: 'Microblading, first touch-up',
        detail: '6 to 8 weeks after your first session, previous clients only',
        price: '$100',
        service: 'microblading',
      },
      {
        name: 'Powder brows, first touch-up',
        detail: '6 to 8 weeks after your first session',
        price: '$125',
        service: 'powder-brows',
      },
      {
        name: 'Microblading colour boost',
        detail: '9 to 18 months',
        price: '$170',
        service: 'microblading',
      },
      {
        name: 'Brow colour boost',
        detail: '19 to 24 months',
        price: '$225',
        // Not on the powder brows page until Jamie confirms it covers them too.
        service: 'microblading',
      },
      {
        name: "Microblading over another artist's work",
        detail: 'For new clients, at full price',
        price: '$275',
        service: 'microblading',
      },
    ],
  },
  {
    heading: 'Eyeliner',
    items: [
      {
        name: 'Lash enhancement liner touch-up',
        price: '$135',
        service: 'permanent-eyeliner',
      },
      {
        name: 'Lash enhancement yearly refresher',
        detail: '12 to 24 months',
        price: '$150',
        service: 'permanent-eyeliner',
      },
      {
        name: 'Lower eyeliner touch-up',
        detail: 'Previous clients only',
        price: '$100',
        service: 'permanent-eyeliner',
      },
      {
        name: 'Top and bottom eyeliner touch-up',
        detail: 'Existing clients only',
        price: '$180',
        service: 'permanent-eyeliner',
      },
    ],
  },
]

export const touchUpsFor = (slug: string) =>
  touchUpGroups.flatMap((g) => g.items).filter((i) => i.service === slug)
