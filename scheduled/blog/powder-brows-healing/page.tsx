// Written 2026-12-19 from the Facts Master and service pages. Health and aftercare
// wording follows the live service pages; Jamie can review before the publish date.
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'powder-brows-healing'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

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
        Healing is the part of powder brows that surprises people most. Your
        brows will look very different at day 3, day 14 and week 6, and almost
        all of it is normal. Here’s what to expect, week by week.
      </p>

      <h2 id="timeline">What is the powder brows healing timeline?</h2>

      <h3 id="days-1-7">Days 1 to 7: dark and bold</h3>
      <p>
        Right after your appointment, your brows will look darker, sharper and
        bolder than the final result. Some redness and tenderness is common.
        This is the week to keep them clean and dry:
      </p>
      <ul>
        <li>Keep the area clean and dry for 7 days</li>
        <li>Apply the aftercare product as directed</li>
        <li>No swimming, saunas or heavy sweating</li>
      </ul>

      <h3 id="week-2">Week 2: flaking and itching</h3>
      <p>
        As the skin heals, it flakes. The brows can look patchy while this
        happens. Let the flakes come away on their own: picking can pull pigment
        out with them. Keep makeup off your brows for the full 2 weeks.
      </p>

      <h3 id="weeks-3-6">Weeks 3 to 6: lighter than you expected</h3>
      <p>
        Once the flakes are gone, the colour often looks much lighter, sometimes
        almost gone in places. Then it gradually comes back up as the skin
        settles. Fading and lightening of about 25 to 50% after the first
        session is completely normal. It’s why every powder brow appointment
        includes a touch-up.
      </p>

      <h3 id="touch-up">Weeks 6 to 8: the touch-up</h3>
      <p>
        At your touch-up, the shape and colour are refined and built up again.
        It’s part of the process, not a fix for something that went wrong.
      </p>

      <h3 id="final">3 to 4 weeks after the touch-up: your final result</h3>
      <p>
        The touch-up heals the same way, usually more quickly, and your final
        result settles 3 to 4 weeks later.
      </p>

      <h2 id="aftercare">What helps powder brows heal well?</h2>
      <ul>
        <li>Follow the 7-day clean-and-dry rule</li>
        <li>Use only the aftercare product you were given</li>
        <li>Keep sun off your brows while they heal</li>
        <li>Don’t pick, scratch or rub</li>
        <li>
          Skip chemical peels and Botox in the brow area for 30 days after
        </li>
        <li>Attend your touch-up</li>
      </ul>

      <h2 id="when-to-worry">When should I get healing checked?</h2>
      <p>
        Some redness, tightness and itching are normal. Increasing pain,
        swelling, heat or discharge are not. A 2025 review in Skin Appendage
        Disorders notes that infection after brow cosmetic tattooing is rare but
        does happen (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          target="_blank"
          rel="noopener noreferrer"
        >
          Shishak and Kuthial, 2025
        </a>
        ). If something doesn’t look or feel right, contact your artist and see
        a doctor.
      </p>
      <p>
        Hygiene in the studio matters too. Interior Health advises checking that
        equipment is sterilized and that the studio has been inspected (
        <a
          href="https://infotel.ca/newsitem/caution-advised-when-getting-cosmetic-tattoos-interior-health/it36990"
          target="_blank"
          rel="noopener noreferrer"
        >
          Interior Health, via iNFOnews
        </a>
        ).
      </p>

      <h2 id="book">Thinking about powder brows?</h2>
      <p>
        Brows on Point is a brow and permanent makeup studio in West Kelowna,
        serving Kelowna, Peachland and Lake Country. For pricing and the
        touch-up, see
        <Link href="/powder-brows">powder brows in West Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
