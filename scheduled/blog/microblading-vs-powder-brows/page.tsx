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

const slug = 'microblading-vs-powder-brows'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const faqs = [
  {
    question: 'What is the difference between microblading and powder brows?',
    answer:
      'Microblading uses a fine hand tool to create individual hair-like strokes. Powder brows use a cosmetic tattoo machine to build up soft, shaded colour across the brow, similar to brow powder or pomade.',
  },
  {
    question: 'Which lasts longer, microblading or powder brows?',
    answer:
      'At Brows on Point, microblading typically lasts 1 to 2 years and powder brows typically last 2 to 3 years, depending on your skin and aftercare.',
  },
  {
    question: 'Are powder brows better for oily skin?',
    answer:
      'Usually, yes. Hair strokes can blur or fade faster on very oily skin, while powder brows suit most skin types, including oily and combination skin.',
  },
  {
    question: 'How much do microblading and powder brows cost?',
    answer:
      'At Brows on Point, microblading is $275 with a $100 touch-up within 2 months, and powder brows are $300 with a $125 touch-up.',
  },
  {
    question: 'Can I get a consultation before choosing?',
    answer:
      'Yes. A free 30-minute consultation is available if you’d like help choosing between microblading and powder brows.',
  },
]

export default function MicrobladingVsPowderBrowsPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'Microblading uses a hand tool to draw fine, hair-like strokes, so it suits you if you want brows that look like natural hair. Powder brows use a machine to build soft, shaded colour, so they suit you if you already fill your brows in and want that look every day. Powder brows also tend to hold better on oily skin.',
        points: [
          'Microblading: hair-like strokes, lasts about 1 to 2 years',
          'Powder brows: soft shading, lasts about 2 to 3 years',
          'Powder brows usually hold better on oily skin',
          'Both need a touch-up within about 2 months',
        ],
      }}
      faqs={faqs}
      relatedPosts={[
        { title: 'Powder Brows', href: '/powder-brows' },
        { title: 'Microblading', href: '/microblading' },
        {
          title: 'What Is Microblading? A Complete Guide',
          href: '/blog/what-is-microblading',
        },
      ]}
    >
      <p>
        A soft, pixelated brow, or a more defined, hair-stroke look? I do both,
        and choosing between them is one of the first things we talk about at a
        consultation. Both are semi-permanent cosmetic tattoos, and both start
        with brow mapping so we agree on the shape before any pigment goes in.
        The real difference is the finish, and which one suits your skin and
        your morning routine.
      </p>

      <StatRow
        label="Microblading and powder brows at a glance"
        stats={[
          { value: '$275', label: 'Microblading' },
          { value: '$300', label: 'Powder brows' },
          { value: '2–2.5 hrs', label: 'Either appointment' },
          { value: '6–8 wks', label: 'Until your touch-up' },
        ]}
      />

      <h2 id="difference">
        What is the difference between microblading and powder brows?
      </h2>
      <p>
        <strong>Microblading</strong> uses a fine hand tool to place pigment in
        thin, hair-like strokes that follow your natural brow hair. The goal is
        brows that look like real hair, not makeup. It’s a great fit if your
        brows are sparse, uneven, or were over-tweezed at some point and never
        quite grew back.
      </p>
      <p>
        <strong>Powder brows</strong> use a cosmetic tattoo machine made for the
        delicate features of the face. I build colour in airy layers of tiny
        pixelated dots, blended into an even, filled-in finish. The result looks
        like a brow powder or pomade, without the five minutes in front of the
        mirror.
      </p>

      <PhotoPair
        photos={[
          {
            src: '/services/permanent-makeup/permanent-makeup-microblading-before-after-01.jpg',
            caption: 'Microblading: fine, hair-like strokes.',
          },
          {
            src: '/services/permanent-makeup/permanent-makeup-powder-brows-before-after-01.jpg',
            caption: 'Powder brows: soft, filled-in shading.',
          },
        ]}
      />

      <h2 id="side-by-side">How do they compare side by side?</h2>
      <CompareTable
        caption="Microblading compared with powder brows"
        columns={['', 'Microblading', 'Powder brows']}
        rows={[
          ['Tool', 'Fine hand tool', 'Cosmetic tattoo machine'],
          ['Finish', 'Individual hair strokes', 'Soft, shaded, filled-in'],
          ['Looks like', 'Real brow hair', 'Brow powder or pomade'],
          ['Best skin', 'Normal to dry', 'Most skin types, including oily'],
          ['Typically lasts', '1 to 2 years', '2 to 3 years'],
          ['Price', '$275', '$300'],
          ['Touch-up', '$100, within 2 months', '$125, at 6 to 8 weeks'],
        ]}
      />

      <h2 id="which-look">Which one looks more natural?</h2>
      <p>
        Microblading usually reads as more “natural” up close, because it mimics
        individual hairs. Powder brows read as more “done”, like a lightly
        filled-in brow. Neither is better. Here’s how I usually explain it:
      </p>
      <ul>
        <li>
          <strong>You go bare-faced most days</strong> and want fuller,
          believable brows: microblading often fits.
        </li>
        <li>
          <strong>You fill your brows in every morning</strong> and want to skip
          that step: powder brows often fit better.
        </li>
        <li>
          <strong>You love a bit of both</strong>: tell me at your consultation,
          and we’ll work out the right look for your face.
        </li>
      </ul>

      <PullQuote>
        Neither is better. The right one is the one that matches how you already
        wear your brows.
      </PullQuote>

      <h2 id="skin-type">Which is better for oily or mature skin?</h2>
      <p>
        Skin type is often the deciding factor. A 2025 review in{' '}
        <em>Skin Appendage Disorders</em> notes that very oily skin is a poor
        candidate for microblading, because the pigment can fade out quickly (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          {...ext}
        >
          Shishak and Kuthial, 2025
        </a>
        ). Powder brows suit most skin types, including the oiliest skin, which
        is why I often suggest them first if your skin runs oily.
      </p>

      <h2 id="how-long">How long do microblading and powder brows last?</h2>
      <p>
        Microblading typically lasts about <strong>1 to 2 years</strong>, and
        powder brows about <strong>2 to 3 years</strong>. Both fade gradually
        rather than disappearing. Sun exposure, skincare and your skin type all
        affect how quickly, and a colour boost when they start to soften keeps
        them looking fresh.
      </p>

      <h2 id="healing">How does healing compare?</h2>
      <p>
        The aftercare is much the same for both: keep the area clean and dry for
        7 days, use the aftercare product I give you, avoid brow makeup for 2
        weeks, and skip swimming, saunas and heavy sweating while it heals.
      </p>
      <p>
        With powder brows, fading and lightening of 25 to 50% after your first
        session is absolutely normal. That’s what the touch-up is for. At your 6
        to 8 week touch-up we go over everything again, and you’ll have your
        final result 3 to 4 weeks later. Microblading also needs a touch-up
        within 2 months, because some strokes don’t hold evenly the first time.
      </p>

      <Callout label="What to check before booking either">
        <p>
          Both are tattoo procedures, so hygiene matters. Interior Health
          advises checking that:
        </p>
        <ul>
          <li>Equipment is sterilized</li>
          <li>Single-use tools are opened in front of you</li>
          <li>The studio has been inspected</li>
        </ul>
        <p>
          (
          <a
            href="https://infotel.ca/newsitem/caution-advised-when-getting-cosmetic-tattoos-interior-health/it36990"
            {...ext}
          >
            Interior Health, via iNFOnews
          </a>
          ). BC lists microblading and micropigmentation among the personal
          services that provincial health guidelines cover (
          <a
            href="https://www2.gov.bc.ca/gov/content/health/keeping-bc-healthy-safe/pses-mpes"
            {...ext}
          >
            Government of BC
          </a>
          ).
        </p>
      </Callout>

      <h2 id="cost">How much do they cost?</h2>
      <ul>
        <li>Microblading: $275, plus a $100 touch-up within 2 months</li>
        <li>Powder brows: $300, plus a $125 touch-up</li>
      </ul>
      <p>
        Permanent makeup appointments need a $50 booking fee, which secures your
        spot. If you’d like help choosing, book a free 30-minute consultation
        and we’ll figure it out together.
      </p>

      <Callout label="When to wait" tone="dark">
        <p>
          Neither treatment is suitable during pregnancy or breastfeeding, or
          with some medical conditions and medications. I’ll ask about your
          health before we start, so we know it’s the right time for you.
        </p>
      </Callout>

      <h2 id="book">Still deciding?</h2>
      <p>
        I do both in my West Kelowna studio, for clients across Kelowna,
        Peachland and Lake Country. If a soft, filled-in finish sounds like you,
        see <Link href="/powder-brows">powder brows in West Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
