// Written 2026-12-19 from the Facts Master and service pages. Health and aftercare
// wording follows the live service pages; Jamie can review before the publish date.
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'microblading-aftercare'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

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
        How you look after new brows in the first couple of weeks has a big
        effect on how the strokes heal and how long they last. Here’s a simple,
        day-by-day guide. Always follow the specific instructions your artist
        gives you.
      </p>

      <h2 id="day-1">Day 1: right after your appointment</h2>
      <p>
        Your brows will look darker and crisper than the final result, and the
        skin may be a little red or tender. Apply the aftercare product as
        directed and keep your hands off.
      </p>

      <h2 id="days-1-7">Days 1 to 7: keep them clean and dry</h2>
      <ul>
        <li>Keep the brow area clean and dry for 7 days</li>
        <li>Keep shower water and face wash away from your brows</li>
        <li>Apply only the aftercare product you were given</li>
        <li>No swimming, saunas, steam rooms or heavy workouts</li>
        <li>
          Sleep on your back if you can, to keep your brows off the pillow
        </li>
      </ul>

      <h2 id="days-3-14">Days 3 to 14: peeling and itching</h2>
      <p>
        A 2025 review in Skin Appendage Disorders notes that peeling usually
        begins around days 3 to 5 (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          target="_blank"
          rel="noopener noreferrer"
        >
          Shishak and Kuthial, 2025
        </a>
        ). The brows may look patchy, and they may itch. Don’t pick, scratch or
        rub: flakes that come away too early can take pigment with them.
      </p>
      <ul>
        <li>Avoid makeup on the brow area for 2 weeks</li>
        <li>Keep direct sun off your brows while they heal</li>
        <li>
          Keep retinol, exfoliating acids and peels well away from the area
        </li>
      </ul>

      <h2 id="weeks-2-6">Weeks 2 to 6: lighter, then settling</h2>
      <p>
        Once the flakes have gone, the strokes often look lighter, and some may
        look faint or missing. That’s normal: the same review notes that pigment
        retention in a first session is incomplete and fading around days 7 to
        10 is expected (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          target="_blank"
          rel="noopener noreferrer"
        >
          Shishak and Kuthial, 2025
        </a>
        ). The colour continues to settle over the following weeks.
      </p>

      <h2 id="touch-up">Within 2 months: your touch-up</h2>
      <p>
        The touch-up fills in any strokes that didn’t hold and refines the
        shape. It’s a planned part of microblading, so book it in.
      </p>

      <h2 id="long-term">After healing: keeping your brows fresh</h2>
      <ul>
        <li>Wear a hat or sunscreen on your brows in strong sun</li>
        <li>Keep retinol and exfoliants off your brows</li>
        <li>Book a colour refresh when your brows look noticeably softer</li>
      </ul>
      <p>
        For more on fading, see
        <Link href="/blog/how-long-does-microblading-last">
          how long microblading lasts
        </Link>
        .
      </p>

      <h2 id="when-to-worry">When should I get my brows checked?</h2>
      <p>
        Mild redness, tightness and itching are part of healing. Increasing
        pain, swelling, heat, spreading redness or discharge are not. Infection
        after microblading is rare, but it does happen (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          target="_blank"
          rel="noopener noreferrer"
        >
          Shishak and Kuthial, 2025
        </a>
        ). If something doesn’t look right, contact your artist and see a
        doctor.
      </p>

      <h2 id="book">Planning new brows?</h2>
      <p>
        Brows on Point is a brow and permanent makeup studio in West Kelowna,
        serving Kelowna, Peachland and Lake Country. For pricing and the
        touch-up, see
        <Link href="/microblading">microblading in West Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
