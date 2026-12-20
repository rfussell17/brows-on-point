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

const slug = 'powder-brows-healing'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const faqs = [
  {
    question: 'How long do powder brows take to heal?',
    answer:
      'The surface usually heals over the first 2 weeks, but colour keeps settling. The touch-up happens at 6 to 8 weeks, and your final result settles 3 to 4 weeks after the touch-up.',
  },
  {
    question: 'Why are my powder brows so dark?',
    answer:
      'Powder brows look darker and bolder for the first several days. The colour softens as the skin heals and flakes.',
  },
  {
    question: 'Is it normal for powder brows to fade after the first session?',
    answer:
      'Yes. Fading and lightening of about 25 to 50% after the first session is normal. The touch-up builds the colour back up.',
  },
  {
    question: 'Can I wear makeup on my brows while they heal?',
    answer: 'Avoid makeup on the brow area for 2 weeks while the skin heals.',
  },
]

export default function PowderBrowsHealingPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'Powder brows look darker and bolder for the first few days, flake as they heal, then look lighter than expected. Fading of about 25 to 50% after the first session is normal. The touch-up at 6 to 8 weeks builds the colour back up, and your final result settles 3 to 4 weeks after that.',
        points: [
          'Days 1 to 7: dark and bold, keep them dry',
          'Week 2: flaking, don’t pick',
          'Weeks 3 to 6: lighter than expected, this is normal',
          'Touch-up at 6 to 8 weeks, final result 3 to 4 weeks later',
        ],
      }}
      faqs={faqs}
      relatedPosts={[
        { title: 'Powder Brows', href: '/powder-brows' },
        {
          title: 'Microblading vs Powder Brows',
          href: '/blog/microblading-vs-powder-brows',
        },
      ]}
    >
      <p>
        Healing is the part of powder brows that surprises people the most, so I
        always talk you through it before you leave my chair. Your brows will
        look very different at day 3, day 14 and week 6, and almost all of it is
        absolutely normal. Here’s what to expect, week by week, so you don’t
        panic at the mirror.
      </p>

      <StatRow
        label="Powder brows healing at a glance"
        stats={[
          { value: '7 days', label: 'Keep them clean and dry' },
          { value: '25–50%', label: 'Normal fading after session one' },
          { value: '6–8 wks', label: 'Your touch-up' },
          { value: '3–4 wks', label: 'Then your final result' },
        ]}
      />

      <PhotoPair
        photos={[
          {
            src: '/services/permanent-makeup/permanent-makeup-powder-brows-before-after-02.jpg',
            caption: 'Powder brows, before and after.',
          },
          {
            src: '/services/permanent-makeup/permanent-makeup-powder-brows-healed-01.jpg',
            caption: 'Healed powder brows: softer than day one.',
          },
        ]}
      />

      <h2 id="timeline">What is the powder brows healing timeline?</h2>
      <Timeline
        steps={[
          {
            when: 'Days 1–7',
            title: 'Dark and bold',
            body: (
              <>
                <p>
                  Your brows will look darker, sharper and bolder than the final
                  result. Some redness and tenderness is common. This is the
                  week to keep them clean and dry:
                </p>
                <ul>
                  <li>Keep the area clean and dry for 7 days</li>
                  <li>Apply the aftercare product as directed</li>
                  <li>No swimming, saunas or heavy sweating</li>
                </ul>
              </>
            ),
          },
          {
            when: 'Week 2',
            title: 'Flaking and itching',
            body: 'As the skin heals, it flakes, and the brows can look patchy. Let the flakes come away on their own, because picking can pull pigment out with them. Keep makeup off your brows for the full 2 weeks.',
          },
          {
            when: 'Weeks 3–6',
            title: 'Lighter than you expected',
            body: 'Once the flakes are gone, the colour often looks much lighter, sometimes almost gone in places. Then it gradually comes back up as the skin settles.',
          },
          {
            when: 'Weeks 6–8',
            title: 'Your touch-up',
            body: 'We go over everything again, refining the shape and building the colour back up.',
          },
          {
            when: '3–4 weeks later',
            title: 'Your final result',
            body: 'The touch-up heals the same way, usually more quickly, and your brows settle into their final look.',
          },
        ]}
      />

      <PullQuote>
        The touch-up is part of the process, not a fix for something that went
        wrong.
      </PullQuote>

      <h2 id="fading">Is it normal for powder brows to fade so much?</h2>
      <p>
        Yes! Fading and lightening of 25 to 50% after your first session is
        absolutely normal. Skin holds pigment differently in different spots,
        and some of it comes away as you heal. That’s exactly why every powder
        brow appointment includes a 6 to 8 week touch-up. If your brows look
        lighter than you hoped at week 4, hang in there.
      </p>

      <h2 id="aftercare">What helps powder brows heal well?</h2>
      <Callout label="My healing rules">
        <ul>
          <li>Follow the 7-day clean-and-dry rule</li>
          <li>Use only the aftercare product I give you</li>
          <li>Keep sun off your brows while they heal</li>
          <li>Don’t pick, scratch or rub</li>
          <li>
            Skip chemical peels and Botox in the brow area for 30 days after
          </li>
          <li>Come to your touch-up</li>
        </ul>
      </Callout>

      <h2 id="normal-or-not">What’s normal, and what isn’t?</h2>
      <CompareTable
        caption="Normal healing compared with signs to get checked"
        columns={['Normal while healing', 'Get it checked']}
        rows={[
          [
            'Redness and tenderness for the first few days',
            'Pain that gets worse instead of better',
          ],
          ['Tightness and itching', 'Swelling that keeps increasing'],
          ['Flaking and patchy colour in week 2', 'Heat or discharge'],
          [
            'Lighter colour in weeks 3 to 6',
            'Anything that doesn’t look or feel right to you',
          ],
        ]}
      />

      <Callout label="When to get healing checked" tone="dark">
        <p>
          A 2025 review in <em>Skin Appendage Disorders</em> notes that
          infection after brow cosmetic tattooing is rare but does happen (
          <a
            href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
            {...ext}
          >
            Shishak and Kuthial, 2025
          </a>
          ). If something doesn’t look or feel right, contact me and see a
          doctor.
        </p>
      </Callout>

      <p>
        Hygiene in the studio matters too. Interior Health advises checking that
        equipment is sterilized and that the studio has been inspected (
        <a
          href="https://infotel.ca/newsitem/caution-advised-when-getting-cosmetic-tattoos-interior-health/it36990"
          {...ext}
        >
          Interior Health, via iNFOnews
        </a>
        ).
      </p>

      <h2 id="book">Thinking about powder brows?</h2>
      <p>
        My brow and permanent makeup studio is in West Kelowna, and I see
        clients from Kelowna, Peachland and Lake Country too. For pricing and
        the touch-up, see{' '}
        <Link href="/powder-brows">powder brows in West Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
