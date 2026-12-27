import assert from 'node:assert/strict'
import { test } from 'node:test'
import { checkSource, checkText } from './check-claims.mjs'

const ids = (text, context) => checkText(text, context).map((p) => p.id)

/** Real lines that were live or queued in December 2026, plus likely future ones. */
const blocked = [
  ['like brow makeup that never comes off', 'never-fades'],
  ['no drilling, no damage to your enamel', 'enamel-safe'],
  ["It's fully reversible", 'fully-reversible'],
  ['24k gold option for sensitive teeth', 'sensitive-teeth'],
  ['Stimulates natural collagen production', 'collagen'],
  ['98-99% success rate of full removal of PMU', 'removal-rate'],
  ['Saline works on any pigment colour', 'removal-rate'],
  ['a gentler alternative to laser', 'better-than-laser'],
  ['Guaranteed 2-4 shades whiter', 'guarantee'],
  ['Guaranteed 2-4 shades whiter', 'whitening-promise'],
  ['Supports healthy new lash growth', 'lash-growth'],
  ['Most of my clients love it', 'invented-experience'],
  ['1500+ happy clients', 'invented-experience'],
  ['Melts fat and helps you detox', 'body-claims'],
  ['20% off this week', 'specials'],
  ['Jamie Fussell', 'wrong-name'],
  ['I offer eyebrow threading', 'not-offered'],
  ['9x Certified', 'certifications'],
  ['Call 250-555-1234', 'phone'],
  ['Microblading is painless', 'painless'],
  ['Upper eyeliner is $230', 'price'],
  ['Keratin $75, BOMB $75', 'price'],
  ['Microblading is $300', 'price'],
  ['Powder brows last 3 to 5 years', 'longevity'],
  ['Microblading lasts up to 3 years', 'longevity'],
  ['9 in 10, or 90%, come back', 'statistic'],
]
for (const [text, id] of blocked)
  test(`blocks: ${text} (${id})`, () => assert.ok(ids(text).includes(id)))

const allowed = [
  'Powder brows typically last 2 to 3 years.',
  'Microblading: $275, plus a $100 touch-up within 2 months',
  'Upper $199, lower $120, both $320',
  'Keratin $80, BOMB $75, Korean $85',
  'Are Tooth Gems Safe for Your Enamel?',
  'I don’t offer laser removal or threading.',
  'Fading of 25 to 50% after the first session is normal.',
  'No result is guaranteed.',
  'A $50 booking fee secures your permanent makeup appointment',
  'Temporary tooth sensitivity can occur with whitening.',
]
for (const text of allowed)
  test(`allows: ${text}`, () => assert.deepEqual(checkText(text), []))

test('uses the page to decide which prices are right', () => {
  assert.deepEqual(ids('Book now from $300', ['powder-brows']), [])
  assert.deepEqual(ids('Book now from $300', ['microblading']), ['price'])
})
test('reads across inline tags, entities and tables, and ignores code and reviews', () => {
  const src = `
    // never comes off
    export const A = () => (
      <>
        <p className="w-[30%]">Lasts <strong>3 to 5</strong> years and won&apos;t hurt</p>
        <blockquote>It was painless</blockquote>
        <CompareTable columns={['', 'Keratin', 'BOMB']} rows={[['Price', '$75', '$75']]} />
      </>
    )`
  const found = checkSource(src, 'src/app/powder-brows/page.tsx').map(
    (p) => p.id,
  )
  assert.deepEqual(found.sort(), ['longevity', 'painless', 'price'])
})
test('an exception needs the rule name and a reason', () => {
  const src = (note) =>
    `export const a = [\n  // ${note}\n  'It is fully reversible',\n]`
  assert.equal(
    checkSource(src('claims-ok: fully-reversible Robin, 2026'), 'a.ts').length,
    0,
  )
  assert.equal(
    checkSource(src('claims-ok: fully-reversible'), 'a.ts').length,
    1,
  )
})
