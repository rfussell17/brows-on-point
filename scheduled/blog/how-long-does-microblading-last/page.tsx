// Written 2026-12-19 from the Facts Master and service pages. Health and aftercare
// wording follows the live service pages; Jamie can review before the publish date.
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'how-long-does-microblading-last'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const faqs = [
  {
    question: 'How long does microblading last?',
    answer:
      'Microblading typically lasts 1 to 2 years, depending on your skin type, sun exposure, skincare and aftercare.',
  },
  {
    question: 'Why is my microblading fading after a week?',
    answer:
      'Some fading around 7 to 10 days is normal, because not all pigment is retained in the first session. The touch-up within 2 months fills those gaps.',
  },
  {
    question: 'Does microblading fade completely?',
    answer:
      'Microblading is semi-permanent and fades gradually over time. Most people book a colour refresh before it fades fully.',
  },
  {
    question: 'Does oily skin make microblading fade faster?',
    answer:
      'Yes. Very oily skin can blur hair strokes and fade them faster. Powder brows are often a better fit for oily skin.',
  },
]

export default function HowLongDoesMicrobladingLastPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'Microblading typically lasts 1 to 2 years. The pigment sits in the upper layers of the skin, so it fades gradually as your skin renews itself. Oily skin, sun exposure and some skincare ingredients speed that up, and a touch-up within 2 months helps the first result settle evenly.',
        points: [
          'Typical result: 1 to 2 years',
          'Touch-up within 2 months of the first session',
          'Oily skin and sun speed up fading',
          'Colour refreshes keep strokes crisp',
        ],
      }}
      faqs={faqs}
      relatedPosts={[
        { title: 'Microblading', href: '/microblading' },
        {
          title: 'What Is Microblading? A Complete Guide',
          href: '/blog/what-is-microblading',
        },
        {
          title: 'Microblading vs Powder Brows',
          href: '/blog/microblading-vs-powder-brows',
        },
      ]}
    >
      <p>
        Microblading is semi-permanent by design. That’s part of the appeal:
        your brows can change with your face and your taste over time. Here’s
        how long it usually lasts, why it fades, and what you can do about it.
      </p>

      <h2 id="how-long">How long does microblading last?</h2>
      <p>
        Microblading typically lasts 1 to 2 years. A 2025 review in Skin
        Appendage Disorders describes it as lasting up to about 3 years,
        depending on the pigment used (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          target="_blank"
          rel="noopener noreferrer"
        >
          Shishak and Kuthial, 2025
        </a>
        ). Where you land depends on your skin, your habits and your aftercare.
      </p>

      <h2 id="why-it-fades">Why does microblading fade?</h2>
      <p>
        Microblading places pigment in the upper layers of the skin rather than
        deep like a traditional tattoo. As your skin renews itself, the pigment
        slowly breaks up and lightens. That’s why it fades gradually instead of
        staying forever, and why the strokes can soften over time.
      </p>

      <h2 id="first-weeks">
        Why does it look lighter after the first week or two?
      </h2>
      <p>
        This surprises a lot of people. The same review notes that pigment
        retention is incomplete in a first microblading session, and a fair
        amount of fading is normal around days 7 to 10, which is why a follow-up
        session is usually needed (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          target="_blank"
          rel="noopener noreferrer"
        >
          Shishak and Kuthial, 2025
        </a>
        ). At Brows on Point, your touch-up happens within 2 months of the first
        appointment.
      </p>

      <h2 id="what-affects-it">What makes microblading fade faster?</h2>
      <ul>
        <li>
          <strong>Oily skin.</strong> Very oily skin can blur strokes and fade
          them faster. If your skin runs oily,
          <Link href="/blog/microblading-vs-powder-brows">
            powder brows may suit you better
          </Link>
          .
        </li>
        <li>
          <strong>Sun and tanning.</strong> UV exposure lightens pigment. A hat
          and sunscreen on healed brows help.
        </li>
        <li>
          <strong>Skincare.</strong> Retinol, exfoliating acids and peels on the
          brow area speed up skin turnover and fading.
        </li>
        <li>
          <strong>Aftercare.</strong> Getting the area wet, sweaty or picked at
          while it heals can pull pigment out early.
        </li>
      </ul>

      <h2 id="keep-it">How can I make microblading last longer?</h2>
      <ul>
        <li>Keep the area clean and dry for 7 days after your appointment</li>
        <li>
          Use the aftercare product as directed, and avoid brow makeup for 2
          weeks
        </li>
        <li>Skip swimming, saunas and heavy sweating while it heals</li>
        <li>Keep direct sun off your brows while they heal</li>
        <li>Keep retinol and exfoliants away from your brows once healed</li>
        <li>Don’t skip the touch-up within 2 months</li>
      </ul>

      <h2 id="refresh">When should I book a colour refresh?</h2>
      <p>
        Once your brows look noticeably softer, usually somewhere in that 1 to 2
        year window, a colour refresh keeps the strokes crisp. Booking before
        they fade completely is usually simpler than starting over.
      </p>

      <h2 id="book">Thinking about microblading?</h2>
      <p>
        Brows on Point is a brow and permanent makeup studio in West Kelowna,
        serving Kelowna, Peachland and Lake Country. For pricing, the touch-up
        and how appointments work, see
        <Link href="/microblading">microblading in West Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
