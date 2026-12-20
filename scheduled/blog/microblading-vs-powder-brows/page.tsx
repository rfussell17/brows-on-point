// Written 2026-12-19 from the Facts Master and service pages. Health and aftercare
// wording follows the live service pages; Jamie can review before the publish date.
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'microblading-vs-powder-brows'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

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
]

export default function MicrobladingVsPowderBrowsPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'Microblading uses a hand tool to draw fine, hair-like strokes, so it suits people who want brows that look like natural hair. Powder brows use a machine to build soft, shaded colour, so they suit people who already fill their brows in and want that look every day. Powder brows also tend to suit oily skin better.',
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
        Microblading and powder brows are both semi-permanent cosmetic tattoos
        for the eyebrows, and both start with brow mapping so the shape is
        agreed before any pigment goes in. The difference is the finish, and
        which one suits your skin and your everyday makeup habits.
      </p>

      <h2 id="difference">
        What is the difference between microblading and powder brows?
      </h2>
      <p>
        <strong>Microblading</strong> uses a fine hand tool to place pigment in
        thin, hair-like strokes that follow your natural brow hair. The goal is
        brows that look like real hair, not makeup.
      </p>
      <p>
        <strong>Powder brows</strong> use a cosmetic tattoo machine designed for
        the face. Colour is built up in airy layers of tiny dots, blended into
        an even, filled-in finish. The result looks like brow powder or pomade.
      </p>

      <h2 id="which-look">Which one looks more natural?</h2>
      <p>
        Microblading usually reads as more “natural” up close, because it mimics
        individual hairs. Powder brows read as more “done”, like a lightly
        filled-in brow. Neither is better. If you go bare-faced most days and
        want fuller brows, microblading often fits. If you already fill your
        brows in every morning and want to skip that step, powder brows often
        fit better.
      </p>

      <h2 id="skin-type">Which is better for oily or mature skin?</h2>
      <p>
        Skin type is often the deciding factor. A 2025 review in Skin Appendage
        Disorders notes that very oily skin is a poor candidate for
        microblading, because the pigment can fade out quickly (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          target="_blank"
          rel="noopener noreferrer"
        >
          Shishak and Kuthial, 2025
        </a>
        ). Powder brows suit most skin types, including oily and combination
        skin, which is why they’re often the first suggestion if your skin runs
        oily.
      </p>

      <h2 id="how-long">How long do microblading and powder brows last?</h2>
      <ul>
        <li>
          <strong>Microblading:</strong> about 1 to 2 years
        </li>
        <li>
          <strong>Powder brows:</strong> about 2 to 3 years
        </li>
      </ul>
      <p>
        Both fade gradually rather than disappearing. Sun exposure, skincare and
        your skin type all affect how quickly.
      </p>

      <h2 id="healing">How does healing compare?</h2>
      <p>
        The aftercare is similar for both: keep the area clean and dry for 7
        days, use the aftercare product you’re given, avoid brow makeup for 2
        weeks, and skip swimming, saunas and heavy sweating while it heals.
      </p>
      <p>
        With powder brows, it’s normal for the colour to fade and lighten by
        about 25 to 50% after the first session. That’s what the touch-up is
        for: at the 6 to 8 week touch-up the brows are refined, and the final
        result settles 3 to 4 weeks later. Microblading also needs a touch-up
        within 2 months, because some strokes don’t hold evenly the first time.
      </p>

      <h2 id="cost">How much do they cost?</h2>
      <ul>
        <li>Microblading: $275, plus a $100 touch-up within 2 months</li>
        <li>Powder brows: $300, plus a $125 touch-up</li>
      </ul>
      <p>
        Permanent makeup appointments need a $50 booking fee, and a free
        30-minute consultation is available if you’d like help choosing.
      </p>

      <h2 id="safety">What should I check before booking either?</h2>
      <p>
        Both are tattoo procedures, so hygiene matters. Interior Health advises
        checking that equipment is sterilized, that single-use tools are opened
        in front of you, and that the studio has been inspected (
        <a
          href="https://infotel.ca/newsitem/caution-advised-when-getting-cosmetic-tattoos-interior-health/it36990"
          target="_blank"
          rel="noopener noreferrer"
        >
          Interior Health, via iNFOnews
        </a>
        ). BC lists microblading and micropigmentation among the personal
        services that provincial health guidelines cover (
        <a
          href="https://www2.gov.bc.ca/gov/content/health/keeping-bc-healthy-safe/pses-mpes"
          target="_blank"
          rel="noopener noreferrer"
        >
          Government of BC
        </a>
        ).
      </p>
      <p>
        Neither is suitable during pregnancy or breastfeeding, or with some
        medical conditions and medications, so you’ll be asked about your health
        first.
      </p>

      <h2 id="book">Still deciding?</h2>
      <p>
        Brows on Point offers both in West Kelowna, for clients across Kelowna,
        Peachland and Lake Country. If you lean towards a soft, filled-in
        finish, see
        <Link href="/powder-brows">powder brows in West Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
