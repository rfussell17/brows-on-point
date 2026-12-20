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

const slug = 'does-microblading-hurt'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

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
        It’s one of the first questions I get about microblading, and it makes
        total sense: it is a cosmetic tattoo. Here’s the honest answer: most of
        my clients find it far more comfortable than they expected. Let me walk
        you through what it actually feels like, and how to make it easier on
        yourself.
      </p>

      <StatRow
        label="Microblading comfort at a glance"
        stats={[
          { value: 'Numbed', label: 'Before any strokes' },
          { value: '2–2.5 hrs', label: 'Full appointment' },
          { value: '48 hrs', label: 'No alcohol before' },
          { value: '1–2 days', label: 'Typical tenderness' },
        ]}
      />

      <h2 id="does-it-hurt">Does microblading hurt?</h2>
      <p>
        I apply a topical anesthetic before any strokes go in. A 2025 review in{' '}
        <em>Skin Appendage Disorders</em> notes that microblading is frequently
        done under topical anesthesia (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          {...ext}
        >
          Shishak and Kuthial, 2025
        </a>
        ). With numbing in place, most people describe the feeling as pressure
        and a light scratching, “cat scratch” sensation rather than sharp pain.
        Everyone’s sensitivity is different, so tell me how you’re doing and
        we’ll go at your pace.
      </p>

      <PullQuote>
        Most clients find it far more comfortable than they expected.
      </PullQuote>

      <h2 id="what-it-feels-like">What does it feel like, step by step?</h2>
      <Timeline
        steps={[
          {
            when: 'Step 1',
            title: 'Brow mapping',
            body: 'No discomfort at all. I measure and draw your shape, and you approve it before anything else happens.',
          },
          {
            when: 'Step 2',
            title: 'Numbing',
            body: 'A topical anesthetic goes on the brow area and is given time to work.',
          },
          {
            when: 'Step 3',
            title: 'Hair strokes',
            body: 'Pressure and a scratching feeling. The tails or the very front of the brow can feel a bit more sensitive.',
          },
          {
            when: 'Step 4',
            title: 'Colour check',
            body: 'A short pause while I check saturation and make adjustments.',
          },
        ]}
      />

      <Photo
        src="/services/permanent-makeup/permanent-makeup-microblading-before-after-02.jpg"
        caption="Microblading before and after."
        square
      />

      <h2 id="what-makes-it-worse">
        What makes microblading feel more uncomfortable?
      </h2>
      <CompareTable
        caption="What can make microblading more uncomfortable"
        columns={['Factor', 'Why it matters']}
        rows={[
          ['Caffeine on the day', 'It can make you jumpier and more sensitive'],
          [
            'Alcohol in the 48 hours before',
            'It can increase bleeding and sensitivity',
          ],
          [
            'Blood thinners',
            'More bleeding, which affects both comfort and results',
          ],
          ['Sunburn or a tan on the brows', 'Skin is already tender'],
          ['Nerves', 'Being tense makes everything feel sharper'],
        ]}
      />

      <Callout label="My prep list for a comfortable appointment">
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
      </Callout>

      <h2 id="after">How do brows feel afterwards?</h2>
      <p>
        Some redness and tenderness right after the appointment is common, and
        usually settles within a day or two. As your brows heal over the next
        week or so, they may feel tight or itchy. That’s absolutely normal. Just
        don’t pick or scratch, and follow the aftercare I give you.
      </p>

      <h2 id="safety">What should I check before booking?</h2>
      <p>
        Comfort also comes down to a clean, careful setup. Interior Health
        advises checking that equipment is sterilized and that single-use tools
        are opened in front of you (
        <a
          href="https://infotel.ca/newsitem/caution-advised-when-getting-cosmetic-tattoos-interior-health/it36990"
          {...ext}
        >
          Interior Health, via iNFOnews
        </a>
        ). Feel free to ask me about any of it.
      </p>

      <h2 id="book">Ready when you are</h2>
      <p>
        My brow and permanent makeup studio is in West Kelowna, and I see
        clients from Kelowna, Peachland and Lake Country too. For pricing and
        how appointments work, see{' '}
        <Link href="/microblading">microblading in West Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
