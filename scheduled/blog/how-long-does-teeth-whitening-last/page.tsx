// Written 2026-12-19, restyled 2026-12-20 in Jamie's first-person voice
// (docs/BLOG-VOICE.md). Facts from the Facts Master and the live service pages.
import {
  Callout,
  CompareTable,
  PhotoPair,
  PullQuote,
  StatRow,
} from '@/components/blog/article'
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'how-long-does-teeth-whitening-last'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const faqs = [
  {
    question: 'How long does teeth whitening last?',
    answer:
      'Results aren’t permanent. Health Canada says whitening results may last up to six months, and Brows on Point’s in-studio whitening lists results of up to 6 months.',
  },
  {
    question: 'Will whitening work on my crowns or veneers?',
    answer:
      'No. Whitening only works on natural teeth, not crowns, veneers, caps, fillings or dentures.',
  },
  {
    question: 'What should I avoid after teeth whitening?',
    answer:
      'Avoid dark, staining foods and drinks such as coffee, tea, red wine and berries for 48 hours afterwards.',
  },
  {
    question: 'Should I see a dentist before teeth whitening?',
    answer:
      'A recent dental checkup is a good idea, especially if you have cavities, gum problems, sensitivity or dental work on your front teeth.',
  },
]

export default function HowLongDoesTeethWhiteningLastPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'Teeth whitening results aren’t permanent, but they can last up to about six months. Coffee, tea, red wine and smoking shorten that. Crowns, veneers and fillings don’t whiten at all. Avoiding dark foods for 48 hours afterwards and keeping up your dental routine help results last.',
        points: [
          'Results can last up to about 6 months',
          'Dark drinks and smoking shorten results',
          'Crowns, veneers and fillings don’t whiten',
          'Avoid staining foods for 48 hours after',
        ],
      }}
      faqs={faqs}
      relatedPosts={[
        { title: 'Teeth Whitening', href: '/teeth-whitening' },
        { title: 'Are Tooth Gems Safe?', href: '/blog/are-tooth-gems-safe' },
      ]}
    >
      <p>
        Professional whitening can make a visible difference in a single
        appointment, and that “wow” moment at the final shade check never gets
        old for me. The question I hear next is always: how long will it last?
        Here’s the honest answer: results aren’t permanent, but they can last{' '}
        <strong>up to about 6 months</strong>. How long yours last depends on
        your teeth and your habits.
      </p>

      <StatRow
        label="In-studio teeth whitening at a glance"
        stats={[
          { value: '6 mos', label: 'Results up to' },
          { value: '40–60', label: 'Minutes in my chair' },
          { value: '48 hrs', label: 'Avoid staining foods' },
          { value: '$99', label: 'Basic session' },
        ]}
      />

      <h2 id="how-long">How long does teeth whitening last?</h2>
      <p>
        Health Canada notes that whitening results may last up to six months (
        <a
          href="https://www.canada.ca/en/health-canada/services/healthy-living/your-health/lifestyles/safe-use-home-tooth-whitening-kits.html"
          {...ext}
        >
          Health Canada
        </a>
        ), and the Canadian Dental Association notes that many people go on to
        have periodic whitening treatments (
        <a
          href="https://www.cda-adc.ca/for-the-public/understanding-your-oral-health/procedures/teeth-whitening"
          {...ext}
        >
          Canadian Dental Association
        </a>
        ). In my studio, in-studio whitening lists results of up to 6 months.
      </p>

      <PhotoPair
        photos={[
          {
            src: '/services/smile/smile-teeth-whitening-basic-before-after-01.jpg',
            caption: 'Basic whitening, before and after.',
          },
          {
            src: '/services/smile/smile-teeth-whitening-ultra-before-after-01.jpg',
            caption: 'Ultra whitening, before and after.',
          },
        ]}
      />

      <h2 id="why-it-fades">Why do teeth go back to their old shade?</h2>
      <p>
        Teeth pick up new surface stains from everyday food and drink, and they
        naturally darken a little with age. Whitening lightens your current
        shade, but it doesn’t stop new stains from forming. That’s why your
        habits after the appointment matter so much.
      </p>

      <PullQuote>
        Whitening lightens the shade you have today. Your habits decide how long
        it stays.
      </PullQuote>

      <h2 id="options">Which whitening option should I choose?</h2>
      <CompareTable
        caption="Brows on Point whitening options"
        columns={['Option', 'What it is', 'Price']}
        rows={[
          [
            'Basic',
            'Two 20-minute whitening sessions with an LED light',
            '$99',
          ],
          [
            'Ultra',
            'Three 20-minute whitening sessions with an LED light',
            '$145',
          ],
          [
            '24K Gold',
            <>
              A gentler, gold-infused option.{' '}
              <Link href="/sensitive-teeth-whitening">See the details</Link>
            </>,
            'Ask me',
          ],
        ]}
      />
      <p>
        Every appointment starts and ends with a shade check, so you can see
        exactly how far your smile has come.
      </p>

      <h2 id="what-shortens-it">What makes whitening fade faster?</h2>
      <ul>
        <li>
          <strong>Dark drinks:</strong> coffee, tea, cola and red wine
        </li>
        <li>
          <strong>Strongly coloured foods:</strong> berries, curry and soy sauce
        </li>
        <li>
          <strong>Smoking</strong> and other tobacco
        </li>
        <li>
          <strong>Skipping</strong> brushing and dental cleanings
        </li>
      </ul>

      <Callout label="My tips for making it last">
        <ul>
          <li>Avoid dark, staining foods and drinks for 48 hours afterwards</li>
          <li>Use a straw for dark drinks when you can</li>
          <li>Rinse with water after coffee, tea or wine</li>
          <li>Keep up your regular brushing, flossing and dental cleanings</li>
          <li>Use a whitening-safe toothpaste</li>
        </ul>
      </Callout>

      <h2 id="wont-whiten">When won’t teeth whitening work?</h2>
      <p>
        Whitening only works on natural teeth. Health Canada is clear that
        whitening products won’t whiten caps, crowns, veneers, fillings or
        dentures (
        <a
          href="https://www.canada.ca/en/health-canada/services/healthy-living/your-health/lifestyles/safe-use-home-tooth-whitening-kits.html"
          {...ext}
        >
          Health Canada
        </a>
        ). Deep internal staining, such as from tetracycline or severe
        fluorosis, may not respond either. The Canadian Dental Association
        recommends seeing a dentist to find the cause of discolouration,
        especially if you have fillings, crowns or root canal treatments (
        <a
          href="https://www.cda-adc.ca/for-the-public/understanding-your-oral-health/procedures/teeth-whitening"
          {...ext}
        >
          Canadian Dental Association
        </a>
        ).
      </p>

      <Callout label="Who should skip whitening for now" tone="dark">
        <p>
          Hold off if you have active cavities, gum disease or gum recession,
          exposed dentin, cracked teeth, a known peroxide allergy, or if you’re
          pregnant, breastfeeding or under 18. Health Canada also notes that
          temporary tooth sensitivity and gum irritation can occur with
          whitening (
          <a
            href="https://www.canada.ca/en/health-canada/services/healthy-living/your-health/lifestyles/safe-use-home-tooth-whitening-kits.html"
            {...ext}
          >
            Health Canada
          </a>
          ), so let me know about any sensitivity before your appointment.
        </p>
      </Callout>

      <h2 id="book">Ready for a brighter smile?</h2>
      <p>
        I offer cosmetic teeth whitening in my West Kelowna studio, for clients
        across Kelowna, Peachland and Lake Country. For options and pricing, see{' '}
        <Link href="/teeth-whitening">teeth whitening in West Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
