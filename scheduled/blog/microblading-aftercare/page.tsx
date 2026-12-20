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

const slug = 'microblading-aftercare'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const faqs = [
  {
    question: 'How long should I keep microblading dry?',
    answer:
      'Keep the brow area clean and dry for 7 days after your appointment.',
  },
  {
    question: 'When can I wear makeup on my brows after microblading?',
    answer: 'Avoid makeup on the brow area for 2 weeks while the skin heals.',
  },
  {
    question: 'Is it normal for microblading to flake?',
    answer:
      'Yes. Peeling usually starts a few days after the appointment. Let the flakes come away on their own.',
  },
  {
    question: 'When is the microblading touch-up?',
    answer:
      'At Brows on Point, your touch-up is within 2 months of your first appointment.',
  },
]

export default function MicrobladingAftercarePage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'Keep new microbladed brows clean and dry for 7 days, use only the aftercare product you’re given, and keep makeup off them for 2 weeks. Skip swimming, saunas, heavy sweating and direct sun while they heal, don’t pick the flakes, and book your touch-up within 2 months.',
        points: [
          'Days 1 to 7: clean, dry, aftercare product only',
          'No brow makeup for 2 weeks',
          'No swimming, saunas or direct sun while healing',
          'Touch-up within 2 months',
        ],
      }}
      faqs={faqs}
      relatedPosts={[
        { title: 'Microblading', href: '/microblading' },
        {
          title: 'How Long Does Microblading Last?',
          href: '/blog/how-long-does-microblading-last',
        },
        {
          title: 'Does Microblading Hurt?',
          href: '/blog/does-microblading-hurt',
        },
      ]}
    >
      <p>
        I’ll be honest: what you do in the first couple of weeks matters almost
        as much as what I do in the chair. How you look after new brows has a
        big effect on how the strokes heal and how long they last. Here’s my
        simple, day-by-day guide. You’ll also leave your appointment with
        written instructions, so always follow those first.
      </p>

      <StatRow
        label="Microblading aftercare at a glance"
        stats={[
          { value: '7 days', label: 'Clean and dry' },
          { value: '2 wks', label: 'No brow makeup' },
          { value: '3–5', label: 'Days until peeling starts' },
          { value: '2 mos', label: 'Touch-up within' },
        ]}
      />

      <h2 id="timeline">
        What does microblading healing look like, day by day?
      </h2>
      <Timeline
        steps={[
          {
            when: 'Day 1',
            title: 'Right after your appointment',
            body: 'Your brows will look darker and crisper than the final result, and the skin may be a little red or tender. Apply the aftercare product as directed and keep your hands off.',
          },
          {
            when: 'Days 1–7',
            title: 'Clean and dry',
            body: (
              <ul>
                <li>Keep the brow area clean and dry for 7 days</li>
                <li>Keep shower water and face wash away from your brows</li>
                <li>Apply only the aftercare product I give you</li>
                <li>No swimming, saunas, steam rooms or heavy workouts</li>
                <li>Sleep on your back if you can</li>
              </ul>
            ),
          },
          {
            when: 'Days 3–14',
            title: 'Peeling and itching',
            body: 'The brows may look patchy and feel itchy. Don’t pick, scratch or rub, because flakes that come away too early can take pigment with them.',
          },
          {
            when: 'Weeks 2–6',
            title: 'Lighter, then settling',
            body: 'Strokes often look lighter once the flakes are gone, and some may look faint or missing. This is absolutely normal.',
          },
          {
            when: 'Within 2 months',
            title: 'Your touch-up',
            body: 'We fill in any strokes that didn’t hold and refine the shape. It’s a planned part of microblading, so book it in.',
          },
        ]}
      />

      <PhotoPair
        photos={[
          {
            src: '/services/permanent-makeup/permanent-makeup-microblading-closeup-01.jpg',
            caption: 'Fresh microblading: darker and crisper at first.',
          },
          {
            src: '/services/permanent-makeup/permanent-makeup-microblading-healed-01.jpg',
            caption: 'Healed: softer, natural-looking strokes.',
          },
        ]}
      />

      <h2 id="peeling">Is peeling and fading normal?</h2>
      <p>
        Yes. A 2025 review in <em>Skin Appendage Disorders</em> notes that
        peeling usually begins around days 3 to 5, that pigment retention in a
        first session is incomplete, and that fading around days 7 to 10 is
        expected (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          {...ext}
        >
          Shishak and Kuthial, 2025
        </a>
        ). The colour keeps settling over the following weeks, and the touch-up
        takes care of the rest.
      </p>

      <PullQuote>
        Don’t judge your brows at week three. Judge them after your touch-up.
      </PullQuote>

      <h2 id="dos-donts">What should I do and avoid while healing?</h2>
      <CompareTable
        caption="Microblading aftercare do’s and don’ts"
        columns={['Do', 'Don’t']}
        rows={[
          [
            'Use only the aftercare product I give you',
            'Use other creams, makeup or brow products for 2 weeks',
          ],
          [
            'Keep the area clean and dry for 7 days',
            'Let shower water or face wash run over your brows',
          ],
          ['Let flakes come away on their own', 'Pick, scratch or rub'],
          [
            'Keep direct sun off your brows',
            'Swim, sauna, steam or do heavy workouts',
          ],
          [
            'Book your touch-up within 2 months',
            'Use retinol, exfoliating acids or peels near the area',
          ],
        ]}
      />

      <h2 id="long-term">How do I keep my brows fresh after healing?</h2>
      <Callout label="Long-term brow care">
        <ul>
          <li>Wear a hat or sunscreen on your brows in strong sun</li>
          <li>Keep retinol and exfoliants off your brows</li>
          <li>Book a colour refresh when your brows look noticeably softer</li>
        </ul>
        <p>
          For more on fading, read{' '}
          <Link href="/blog/how-long-does-microblading-last">
            how long microblading lasts
          </Link>
          .
        </p>
      </Callout>

      <h2 id="when-to-worry">When should I get my brows checked?</h2>
      <Callout label="Signs to get checked" tone="dark">
        <p>
          Mild redness, tightness and itching are part of healing. Increasing
          pain, swelling, heat, spreading redness or discharge are not.
          Infection after microblading is rare, but it does happen (
          <a
            href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
            {...ext}
          >
            Shishak and Kuthial, 2025
          </a>
          ). If something doesn’t look right, contact me and see a doctor.
        </p>
      </Callout>

      <h2 id="book">Planning new brows?</h2>
      <p>
        My brow and permanent makeup studio is in West Kelowna, and I see
        clients from Kelowna, Peachland and Lake Country too. For pricing and
        the touch-up, see{' '}
        <Link href="/microblading">microblading in West Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
