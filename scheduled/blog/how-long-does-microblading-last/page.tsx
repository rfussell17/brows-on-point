// Written 2026-12-19, restyled 2026-12-20 in Jamie's first-person voice
// (docs/BLOG-VOICE.md). Facts from the Facts Master and the live service pages.
import {
  Callout,
  CompareTable,
  PhotoPair,
  PullQuote,
  StatRow,
  Timeline,
} from '@/components/blog/article'
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'how-long-does-microblading-last'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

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
        “How long will these last?” is usually the second question I hear about
        microblading, right after “does it hurt?” Here’s the honest answer:
        microblading typically lasts <strong>1 to 2 years</strong>. It’s
        semi-permanent by design, and that’s part of the appeal. Your brows can
        change with your face and your taste over time.
      </p>

      <StatRow
        label="Microblading at a glance"
        stats={[
          { value: '1–2 yrs', label: 'Typically lasts' },
          { value: '7–10', label: 'Days until normal fading' },
          { value: '2 mos', label: 'Book your touch-up within' },
          { value: '$275', label: 'First session' },
        ]}
      />

      <h2 id="how-long">How long does microblading last?</h2>
      <p>
        Most of my clients get 1 to 2 years before their brows need a colour
        refresh. A 2025 review in <em>Skin Appendage Disorders</em> describes
        microblading as lasting up to about 3 years, depending on the pigment
        used (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          {...ext}
        >
          Shishak and Kuthial, 2025
        </a>
        ). Where you land depends on your skin, your habits and your aftercare.
      </p>

      <PhotoPair
        photos={[
          {
            src: '/services/permanent-makeup/permanent-makeup-microblading-closeup-01.jpg',
            caption: 'Fresh hair strokes, right after the appointment.',
          },
          {
            src: '/services/permanent-makeup/permanent-makeup-microblading-healed-01.jpg',
            caption: 'Healed microblading: softer, more natural strokes.',
          },
        ]}
      />

      <h2 id="why-it-fades">Why does microblading fade?</h2>
      <p>
        Microblading places pigment in the upper layers of the skin rather than
        deep like a traditional tattoo. As your skin renews itself, the pigment
        slowly breaks up and lightens. That’s why it fades gradually instead of
        staying forever, and why the strokes soften over time.
      </p>

      <PullQuote>
        Semi-permanent is a feature, not a flaw. Your brows can grow with you.
      </PullQuote>

      <h2 id="first-weeks">
        Why does it look lighter after the first week or two?
      </h2>
      <p>
        This one surprises a lot of people, so I always warn you ahead of time.
        Pigment retention is incomplete after a first microblading session, and
        a fair amount of fading around days 7 to 10 is normal, which is why a
        follow-up session is usually needed (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          {...ext}
        >
          Shishak and Kuthial, 2025
        </a>
        ). In my studio, your touch-up happens within 2 months of the first
        appointment.
      </p>

      <Timeline
        steps={[
          {
            when: 'Day 0',
            title: 'Fresh brows',
            body: 'Strokes look crisp and a little darker than your final result.',
          },
          {
            when: 'Days 3–10',
            title: 'Light flaking and fading',
            body: 'The brows can look patchy or lighter as the skin heals. This is absolutely normal.',
          },
          {
            when: 'Within 2 months',
            title: 'Your touch-up',
            body: 'We fill any strokes that didn’t hold evenly and fine-tune the shape.',
          },
          {
            when: '1–2 years',
            title: 'Colour refresh',
            body: 'Once the strokes look noticeably softer, a refresh brings them back.',
          },
        ]}
      />

      <h2 id="what-affects-it">What makes microblading fade faster?</h2>
      <CompareTable
        caption="What speeds up microblading fading"
        columns={['Factor', 'Why it matters', 'What I suggest']}
        rows={[
          [
            'Oily skin',
            'Very oily skin can blur strokes and fade them faster',
            <>
              Consider{' '}
              <Link href="/blog/microblading-vs-powder-brows">
                powder brows instead
              </Link>
            </>,
          ],
          [
            'Sun and tanning',
            'UV exposure lightens pigment',
            'A hat and sunscreen on healed brows',
          ],
          [
            'Skincare',
            'Retinol, exfoliating acids and peels speed up skin turnover',
            'Keep them away from your brows',
          ],
          [
            'Aftercare',
            'Water, sweat or picking while healing can pull pigment out early',
            'Follow the 7-day rules below',
          ],
        ]}
      />

      <Callout label="My rules for making it last">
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
      </Callout>

      <h2 id="refresh">When should I book a colour refresh?</h2>
      <p>
        Once your brows look noticeably softer, usually somewhere in that 1 to 2
        year window, a colour refresh keeps the strokes crisp. Take it from me:
        booking before they fade completely is simpler than starting over.
      </p>

      <h2 id="book">Thinking about microblading?</h2>
      <p>
        My brow and permanent makeup studio is in West Kelowna, and I see
        clients from Kelowna, Peachland and Lake Country too. For pricing, the
        touch-up and how appointments work, see{' '}
        <Link href="/microblading">microblading in West Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
