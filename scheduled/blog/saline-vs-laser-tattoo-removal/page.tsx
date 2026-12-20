// Written 2026-12-19, restyled 2026-12-20 in Jamie's first-person voice
// (docs/BLOG-VOICE.md). Facts from the Facts Master and the live service pages.
import {
  Callout,
  CompareTable,
  Photo,
  PullQuote,
  StatRow,
  Timeline,
} from '@/components/blog/article'
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'saline-vs-laser-tattoo-removal'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const faqs = [
  {
    question: 'Is saline removal better than laser?',
    answer:
      'They work differently. Saline lifts pigment out of the skin and is often chosen for brow permanent makeup and small tattoos. Laser breaks pigment down with light energy. The right choice depends on the tattoo, the area and your skin.',
  },
  {
    question: 'How many saline removal sessions will I need?',
    answer:
      'Most removals need more than one session. The number depends on how much pigment there is, how deep it sits and how your skin heals. Your consultation gives you an estimate.',
  },
  {
    question: 'How long between saline removal sessions?',
    answer:
      'Full healing takes about 6 to 8 weeks. Wait until then before another saline session or new permanent makeup in the same area.',
  },
  {
    question: 'Does Brows on Point offer laser removal?',
    answer:
      'No. Brows on Point offers saline removal only, and can explain how it compares with laser if you’re deciding.',
  },
]

export default function SalineVsLaserTattooRemovalPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'Saline removal works a saline solution into the skin to lift pigment out, while laser removal breaks pigment into smaller particles for the body to clear. Saline is often chosen for brow permanent makeup and small tattoos. Both usually take more than one session, with full healing in between.',
        points: [
          'Saline lifts pigment out; laser breaks it down',
          'Saline is often used for brow PMU',
          'Most removals need more than one session',
          'Allow 6 to 8 weeks of healing between sessions',
        ],
      }}
      faqs={faqs}
      relatedPosts={[
        {
          title: 'Saline Tattoo and PMU Removal',
          href: '/saline-tattoo-removal',
        },
        {
          title: 'How Long Does Microblading Last?',
          href: '/blog/how-long-does-microblading-last',
        },
      ]}
    >
      <p>
        Maybe your old brows have turned an odd colour, the shape no longer
        suits you, or you’d love a fresh start before new permanent makeup.
        Whatever the reason, you have options. Saline and laser are the two main
        ways to remove it. I offer saline removal in my studio. I don’t offer
        laser, but I’m happy to explain how the two compare so you can pick
        what’s right for you.
      </p>

      <StatRow
        label="Saline removal at a glance"
        stats={[
          { value: '90 min', label: 'Per session' },
          { value: '$125', label: 'Per session' },
          { value: '7–14', label: 'Days for the scab to fall off' },
          { value: '6–8 wks', label: 'Full healing between sessions' },
        ]}
      />

      <h2 id="how-saline-works">How does saline tattoo removal work?</h2>
      <p>
        Saline removal uses a needled machine to work a saline solution into the
        treated area. The saline draws pigment up and out of the skin, and it
        comes away with the scab as the area heals. No laser equipment is
        involved, and it works on all PMU and small tattoos.
      </p>

      <Photo
        src="/services/permanent-makeup/permanent-makeup-removal-saline-before-after-01.jpg"
        caption="Saline removal of old brow permanent makeup, before and after."
        square
      />

      <h2 id="how-laser-works">How does laser tattoo removal work?</h2>
      <p>
        Laser removal uses light energy. Cleveland Clinic explains that lasers
        heat ink particles in the skin and break them into smaller particles
        that your immune system then clears away (
        <a
          href="https://my.clevelandclinic.org/health/treatments/8313-laser-removal-of-tattoos"
          {...ext}
        >
          Cleveland Clinic
        </a>
        ). Laser is widely used for larger body tattoos.
      </p>

      <CompareTable
        caption="Saline removal compared with laser removal"
        columns={['', 'Saline removal', 'Laser removal']}
        rows={[
          [
            'How it works',
            'Lifts pigment up and out of the skin',
            'Breaks pigment into smaller particles your body clears',
          ],
          [
            'Often chosen for',
            'Brow PMU, microblading, small tattoos',
            'Larger body tattoos',
          ],
          ['Near the eyes', 'No laser involved', 'Uses light energy'],
          [
            'Sessions',
            'Often more than one',
            'Can take 6 to 12 visits, sometimes more',
          ],
          ['At Brows on Point', '$125 per session', 'Not offered'],
        ]}
      />

      <h2 id="brows">Which is better for eyebrow permanent makeup?</h2>
      <p>
        Saline is often chosen for brow permanent makeup, microblading and small
        tattoos, because it works on any pigment colour and involves no laser
        near the eyes. Laser can be a better fit for large tattoos elsewhere on
        the body. A consultation is the best way to find out which suits your
        situation.
      </p>

      <PullQuote>
        You’re not stuck with brows you don’t love. There’s a way back.
      </PullQuote>

      <h2 id="emergency">What if my permanent makeup is brand new?</h2>
      <p>
        If you’ve just had permanent makeup done and you’re unhappy with it,
        don’t wait. Emergency removal, done less than 72 hours after fresh PMU,
        can have up to a 98% removal success rate after one session. The sooner
        you reach out, the better.
      </p>

      <h2 id="sessions">How many sessions does each take?</h2>
      <p>
        Both usually take more than one session. Cleveland Clinic notes that
        laser removal can take 6 to 12 visits, sometimes more (
        <a
          href="https://my.clevelandclinic.org/health/treatments/8313-laser-removal-of-tattoos"
          {...ext}
        >
          Cleveland Clinic
        </a>
        ). Saline removal of brow permanent makeup often needs more than one
        session too, depending on how much pigment there is and how deep it
        sits. I’ll give you an estimate at your consultation, so there are no
        surprises.
      </p>

      <h2 id="healing">What does healing look like after saline removal?</h2>
      <Timeline
        steps={[
          {
            when: 'Days 1–3',
            title: 'Keep it dry so a scab forms',
            body: (
              <ul>
                <li>
                  Blot with a clean paper towel every 30 to 60 minutes for the
                  first few hours
                </li>
                <li>
                  No water on the area, and keep shower spray off your face
                </li>
                <li>Skip ointments and creams for now</li>
              </ul>
            ),
          },
          {
            when: 'Days 4–14',
            title: 'Hands off the scab',
            body: (
              <ul>
                <li>Let it fall off on its own, usually within 7 to 14 days</li>
                <li>
                  Avoid heavy workouts, saunas, hot tubs and long hot showers
                </li>
                <li>
                  Keep makeup, active skincare and sunscreen off until the skin
                  has closed
                </li>
              </ul>
            ),
          },
          {
            when: 'Weeks 2–8',
            title: 'Soothe and protect',
            body: (
              <ul>
                <li>
                  Apply vitamin E oil or your recommended healing gel to the
                  fresh skin
                </li>
                <li>
                  Protect it from direct sun with a hat, sunglasses or mineral
                  sunscreen
                </li>
                <li>Wait for full healing before another session</li>
              </ul>
            ),
          },
        ]}
      />

      <Callout label="The one rule I really mean" tone="dark">
        <p>
          Don’t pick the scab. The pigment we lifted is sitting in it, and
          pulling it off early can compromise your results and risks scarring.
        </p>
      </Callout>

      <h2 id="who-should-wait">Who should wait?</h2>
      <p>
        Saline removal isn’t suitable during pregnancy or breastfeeding, with
        active skin conditions or uncontrolled autoimmune conditions, after
        recent chemotherapy, while taking blood thinners, with a history of
        keloid scarring, or with an allergy to aloe. Lupus or rheumatoid
        arthritis needs to be controlled and cleared with a doctor’s note first.
      </p>

      <h2 id="book">Thinking about removal?</h2>
      <p>
        I offer saline removal for permanent makeup and small tattoos in my West
        Kelowna studio, for clients across Kelowna, Peachland and Lake Country.
        For the process and pricing, see{' '}
        <Link href="/saline-tattoo-removal">
          saline tattoo removal in West Kelowna
        </Link>
        .
      </p>
    </BlogPostLayout>
  )
}
