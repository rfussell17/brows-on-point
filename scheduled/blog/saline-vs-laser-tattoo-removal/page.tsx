// Written 2026-12-19 from the Facts Master and service pages. Health and aftercare
// wording follows the live service pages; Jamie can review before the publish date.
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'saline-vs-laser-tattoo-removal'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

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
        suits you, or you’d like a fresh start before new permanent makeup.
        Saline and laser are the two main ways to remove it. Here’s how they
        compare.
      </p>

      <h2 id="how-saline-works">How does saline tattoo removal work?</h2>
      <p>
        Saline removal uses a needled machine to work a saline solution into the
        treated area. The saline draws pigment up and out of the skin, where it
        comes away with the scab as the area heals. No laser equipment is
        involved.
      </p>

      <h2 id="how-laser-works">How does laser tattoo removal work?</h2>
      <p>
        Laser removal uses light energy. Cleveland Clinic explains that lasers
        heat ink particles in the skin and break them into smaller particles
        that your immune system then clears away (
        <a
          href="https://my.clevelandclinic.org/health/treatments/8313-laser-removal-of-tattoos"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cleveland Clinic
        </a>
        ). Laser is widely used for larger body tattoos.
      </p>

      <h2 id="brows">Which is better for eyebrow permanent makeup?</h2>
      <p>
        Saline is often chosen for brow permanent makeup, microblading and small
        tattoos, because it works on any pigment colour and involves no laser
        near the eyes. Laser can be a better fit for large tattoos elsewhere on
        the body. A consultation is the best way to find out which suits your
        situation.
      </p>

      <h2 id="sessions">How many sessions does each take?</h2>
      <p>
        Both usually take more than one session. Cleveland Clinic notes that
        laser removal can take 6 to 12 visits, sometimes more (
        <a
          href="https://my.clevelandclinic.org/health/treatments/8313-laser-removal-of-tattoos"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cleveland Clinic
        </a>
        ). Saline removal of brow permanent makeup often requires more than one
        session too, depending on how much pigment there is and how deep it
        sits. Your consultation includes an estimate of how many sessions to
        expect.
      </p>

      <h2 id="healing">What does healing look like after saline removal?</h2>
      <ul>
        <li>
          <strong>Days 1 to 3:</strong> blot the area regularly for the first
          few hours, keep it strictly dry, and skip ointments so a firm scab can
          form
        </li>
        <li>
          <strong>Days 4 to 14:</strong> let the scab fall off on its own, and
          avoid workouts, saunas and hot tubs
        </li>
        <li>
          <strong>Weeks 2 to 8:</strong> soothe the fresh skin, protect it from
          the sun, and wait for full healing before another session
        </li>
      </ul>
      <p>
        Full healing takes 6 to 8 weeks. Picking at the scab can affect results
        and risks scarring.
      </p>

      <h2 id="who-should-wait">Who should wait?</h2>
      <p>
        Saline removal isn’t suitable during pregnancy or breastfeeding, with
        active skin conditions or uncontrolled autoimmune conditions, after
        recent chemotherapy, while taking blood thinners, with a history of
        keloid scarring, or with an allergy to aloe.
      </p>

      <h2 id="book">Thinking about removal?</h2>
      <p>
        Brows on Point offers saline removal for permanent makeup and small
        tattoos in West Kelowna, for clients across Kelowna, Peachland and Lake
        Country. For the process and pricing, see
        <Link href="/saline-tattoo-removal">
          saline tattoo removal in West Kelowna
        </Link>
        .
      </p>
    </BlogPostLayout>
  )
}
