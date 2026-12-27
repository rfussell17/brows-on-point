/**
 * Touch-up prices (Facts Master F045 to F053; checked against the booking page
 * 2026-12-27). Kept out of service-data's serviceOptions on purpose: those feed
 * the "from" prices in schema and llms.txt, and a touch-up isn't a first session.
 */
export const TOUCH_UPS_PATH = '/touch-ups'

export const TOUCH_UP_NOTE =
  "Touch-ups aren't included in the price of your first session. They're booked and priced separately."

export const touchUpGroups: Array<{
  heading: string
  items: Array<{ name: string; detail?: string; price: string }>
}> = [
  {
    heading: 'Brows',
    items: [
      {
        name: 'Microblading, first touch-up',
        detail: 'Previous clients only',
        price: '$100',
      },
      {
        name: 'Powder brows, first touch-up',
        detail: 'Within 2 months of your first session',
        price: '$125',
      },
      {
        name: 'Microblading colour boost',
        detail: '9 to 18 months',
        price: '$170',
      },
      {
        name: 'Brow colour boost',
        detail: '19 to 24 months',
        price: '$225',
      },
      {
        name: "Microblading over another artist's work",
        detail: 'For new clients, at full price',
        price: '$275',
      },
    ],
  },
  {
    heading: 'Eyeliner',
    items: [
      { name: 'Lash enhancement liner touch-up', price: '$135' },
      {
        name: 'Lash enhancement yearly refresher',
        detail: '12 to 24 months',
        price: '$150',
      },
      {
        name: 'Lower eyeliner touch-up',
        detail: 'Previous clients only',
        price: '$100',
      },
      {
        name: 'Top and bottom eyeliner touch-up',
        detail: 'Existing clients only',
        price: '$180',
      },
    ],
  },
]
