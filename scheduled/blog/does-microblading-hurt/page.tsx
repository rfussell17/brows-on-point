// Written 2026-12-19 from the Facts Master and service pages. Health and aftercare
// wording follows the live service pages; Jamie can review before the publish date.
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'does-microblading-hurt'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const faqs = [
  {
    question: 'Does microblading hurt?',
    answer:
      'A topical anesthetic is applied before the procedure, so most people describe it as pressure and light scratching rather than sharp pain. Everyone’s sensitivity is different.',
  },
  {
    question: 'Is microblading more painful than a tattoo?',
    answer:
      'Microblading uses a hand tool and works in the upper layers of the skin, and it’s done under topical numbing. Many people find it more comfortable than they expected.',
  },
  {
    question: 'How can I make microblading hurt less?',
    answer:
      'Follow the preparation steps: no alcohol for 48 hours before, no caffeine on the day, and no blood thinners for 2 weeks before unless prescribed.',
  },
  {
    question: 'Will my brows be sore afterwards?',
    answer:
      'Some tenderness and redness right after the appointment is common and usually settles within a day or two.',
  },
]

export default function DoesMicrobladingHurtPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'With a topical anesthetic, most people describe microblading as pressure and a light scratching feeling rather than sharp pain. Sensitivity varies, and it tends to be higher with caffeine, alcohol or blood thinners in your system, which is why the preparation steps matter.',
        points: [
          'Topical numbing is applied before strokes begin',
          'Most people feel pressure and scratching',
          'Caffeine and alcohol can increase sensitivity',
          'Tenderness afterwards usually settles quickly',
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
          title: 'How Long Does Microblading Last?',
          href: '/blog/how-long-does-microblading-last',
        },
      ]}
    >
      <p>
        It’s one of the first questions people ask about microblading, and it
        makes sense: it is a cosmetic tattoo. The honest answer is that most
        people find it much more comfortable than they expected. Here’s what it
        feels like and how to make it easier.
      </p>

      <h2 id="does-it-hurt">Does microblading hurt?</h2>
      <p>
        A topical anesthetic is applied before any strokes go in. A 2025 review
        in Skin Appendage Disorders notes that microblading is frequently done
        under topical anesthesia (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          target="_blank"
          rel="noopener noreferrer"
        >
          Shishak and Kuthial, 2025
        </a>
        ). With numbing in place, most people describe the feeling as pressure
        and a light scratching or “cat scratch” sensation rather than sharp
        pain.
      </p>

      <h2 id="what-it-feels-like">What does it feel like, step by step?</h2>
      <ol>
        <li>
          <strong>Brow mapping:</strong> no discomfort at all. Your shape is
          measured and drawn on, and you approve it first.
        </li>
        <li>
          <strong>Numbing:</strong> a topical anesthetic is applied to the brow
          area.
        </li>
        <li>
          <strong>Strokes:</strong> pressure and a scratching feeling. Some
          areas, often the tails or the very front of the brow, can feel more
          sensitive.
        </li>
        <li>
          <strong>Colour check:</strong> a short pause to check saturation and
          make adjustments.
        </li>
      </ol>

      <h2 id="what-makes-it-worse">
        What makes microblading feel more uncomfortable?
      </h2>
      <ul>
        <li>
          <strong>Caffeine</strong> on the day can make you jumpier and more
          sensitive
        </li>
        <li>
          <strong>Alcohol</strong> in the 48 hours before can increase bleeding
          and sensitivity
        </li>
        <li>
          <strong>Blood thinners</strong> increase bleeding, which can affect
          both comfort and results
        </li>
        <li>
          <strong>Sunburn or tanning</strong> on the brow area makes skin more
          tender
        </li>
        <li>
          <strong>Nerves.</strong> Being tense makes everything feel sharper
        </li>
      </ul>

      <h2 id="how-to-prepare">How should I prepare to keep it comfortable?</h2>
      <ul>
        <li>
          Avoid blood thinners for 2 weeks before, unless they’re prescribed
        </li>
        <li>No alcohol for 48 hours before your appointment</li>
        <li>No caffeine on the day</li>
        <li>Stop retinol on the brow area 2 weeks before</li>
        <li>No chemical peels or Botox in the brow area 30 days before</li>
        <li>Eat beforehand and arrive with time to settle in</li>
      </ul>

      <h2 id="after">How do brows feel afterwards?</h2>
      <p>
        Some redness and tenderness right after the appointment is common, and
        usually settles within a day or two. As the brows heal over the next
        week or so, they may feel tight or itchy. Don’t pick or scratch, and
        follow the aftercare you’re given.
      </p>

      <h2 id="safety">What should I check before booking?</h2>
      <p>
        Comfort also depends on a clean, careful setup. Interior Health advises
        checking that equipment is sterilized and that single-use tools are
        opened in front of you (
        <a
          href="https://infotel.ca/newsitem/caution-advised-when-getting-cosmetic-tattoos-interior-health/it36990"
          target="_blank"
          rel="noopener noreferrer"
        >
          Interior Health, via iNFOnews
        </a>
        ).
      </p>

      <h2 id="book">Ready when you are</h2>
      <p>
        Brows on Point is a brow and permanent makeup studio in West Kelowna,
        serving Kelowna, Peachland and Lake Country. For pricing and how
        appointments work, see
        <Link href="/microblading">microblading in West Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
