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

const slug = 'how-long-does-a-lash-lift-last'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const faqs = [
  {
    question: 'How long does a lash lift last?',
    answer:
      'A lash lift and tint typically lasts 6 to 12 weeks. It grows out gradually as your natural lashes shed and are replaced, rather than dropping all at once.',
  },
  {
    question: 'Does a keratin lash lift last longer?',
    answer:
      'At Brows on Point, the Keratin Lash Lift and Tint is the option with results lasting up to 12 weeks. How long any lift lasts still depends on your own lash growth cycle and aftercare.',
  },
  {
    question: 'How soon can I get another lash lift?',
    answer:
      'Wait at least 4 weeks after a previous lash lift before booking another one. Most people rebook when the lift has visibly grown out, which is often 6 to 12 weeks.',
  },
  {
    question: 'Does the tint last as long as the lift?',
    answer:
      'The tint and lift are applied together, and both grow out as your lashes are replaced. Oil-based makeup removers can fade tint faster, so a gentle, oil-free remover helps it hold.',
  },
  {
    question: 'Can I wear mascara after a lash lift?',
    answer:
      'Skip mascara and eye makeup for the first 48 hours. After that you can wear it, though most clients find they don’t need it.',
  },
]

export default function HowLongDoesALashLiftLastPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'A lash lift and tint typically lasts 6 to 12 weeks. The curl doesn’t wear off so much as grow out, because every lash sheds and is replaced on its own natural cycle. Your aftercare in the first 48 hours and the lift you choose both decide where you land in that range.',
        points: [
          'Typical result: 6 to 12 weeks',
          'The lift grows out with your natural lash cycle',
          'The first 48 hours of aftercare matter most',
          'Wait at least 4 weeks between lifts',
        ],
      }}
      faqs={faqs}
      relatedPosts={[
        { title: 'Lash Lift and Tint', href: '/lash-lift-and-tint' },
        {
          title: 'How to Make Your Lash Lift and Tint Last Longer',
          href: '/blog/lash-lift-aftercare-tips',
        },
      ]}
    >
      <p>
        This is the question I get asked the most, usually while you’re still
        lying on my bed with your eyes closed! Here’s the honest answer: a lash
        lift and tint typically lasts <strong>6 to 12 weeks</strong>. Where you
        land in that range comes down to your natural lashes, the lift you
        choose, and what you do in the first two days after your appointment.
      </p>

      <StatRow
        label="Lash lift at a glance"
        stats={[
          { value: '6–12', label: 'Weeks it typically lasts' },
          { value: '45–60', label: 'Minutes in my chair' },
          { value: '48 hrs', label: 'Keep it dry' },
          { value: '4 wks', label: 'Minimum between lifts' },
        ]}
      />

      <h2 id="how-long">How long does a lash lift last?</h2>
      <p>
        A lash lift doesn’t “drop” on a set date. Each lifted lash eventually
        sheds, and a new, straight lash grows in its place. Over a few weeks the
        mix of lifted and new lashes shifts, and that’s when you’ll notice it’s
        time to rebook. Most of my clients come back somewhere between 6 and 12
        weeks.
      </p>
      <p>
        So if a friend tells you hers lasted 12 weeks and yours looks ready at
        7, that’s not a bad lift. It’s just your lashes doing their own thing.
      </p>

      <PhotoPair
        photos={[
          {
            src: '/services/lashes/lashes-lift-keratin-before-after-01.jpg',
            caption: 'Keratin Lash Lift and Tint, before and after.',
          },
          {
            src: '/services/lashes/lashes-lift-bomb-before-after-01.jpg',
            caption: 'My signature BOMB Lash Lift and Tint, before and after.',
          },
        ]}
      />

      <h2 id="why-it-grows-out">Why does a lash lift grow out?</h2>
      <p>
        Every eyelash follows its own growth cycle. A review in{' '}
        <em>Aesthetic Plastic Surgery</em> puts the full eyelash cycle at about
        5 to 11 months, with an active growth phase of roughly 1 to 2 months
        followed by a long resting phase (
        <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3036812" {...ext}>
          Jones, 2010
        </a>
        ). Because your lashes are all at different points in that cycle, some
        shed within weeks of your appointment while others hold their curl much
        longer.
      </p>

      <Timeline
        steps={[
          {
            when: 'Day 0',
            title: 'Fresh lift and tint',
            body: 'Lashes are lifted from the root and tinted. This is your “I woke up like this!” moment.',
          },
          {
            when: 'Days 1–2',
            title: 'The curl is still setting',
            body: 'No water, steam, heat or rubbing. This is the window that decides how long your lift holds.',
          },
          {
            when: 'Weeks 3–6',
            title: 'New lashes start to show',
            body: 'A few straight new lashes grow in among the lifted ones. Totally normal.',
          },
          {
            when: 'Weeks 6–12',
            title: 'Time to rebook',
            body: 'Enough lashes have cycled through that the lift looks mixed. Most clients rebook here.',
          },
        ]}
      />

      <p>
        That’s also why Cleveland Clinic calls lash lifts semi-permanent: the
        effect lasts until your natural lashes grow out, and then you repeat the
        treatment (
        <a
          href="https://health.clevelandclinic.org/are-lash-lifts-safe"
          {...ext}
        >
          Cleveland Clinic
        </a>
        ).
      </p>

      <PullQuote>
        The curl doesn’t wear off. It grows out, one lash at a time.
      </PullQuote>

      <h2 id="which-lift">Which lash lift lasts the longest?</h2>
      <p>
        I offer three versions in my studio, and they each give a slightly
        different curl. Every one of them includes a tint.
      </p>

      <CompareTable
        caption="Brows on Point lash lift options compared"
        columns={['Lift', 'The look', 'Good to know', 'Price']}
        rows={[
          [
            'Keratin Lash Lift and Tint',
            'A natural curl and a beautiful result',
            'Infused with keratin protein. Results lasting up to 12 weeks.',
            '$80',
          ],
          [
            'BOMB Lash Lift and Tint',
            'My signature. A more dramatic curl',
            'A biotin-infused formula added for extra hold.',
            '$70',
          ],
          [
            'Korean Lash Lift and Tint',
            'A gentler, more relaxed curl',
            'A Korean technique and specialized product.',
            '$75',
          ],
        ]}
      />

      <p>
        If you’re on the fence, tell me what you want to see in the mirror. Want
        those eyes to pop? Go BOMB. Want the softest, most “are those even
        done?” look? Korean is your lift. Want the longest stretch between
        appointments? Keratin.
      </p>

      <h2 id="what-affects-it">
        What makes a lash lift last longer or shorter?
      </h2>
      <ul>
        <li>
          <strong>The first 48 hours.</strong> Water, steam, heat and rubbing
          can relax the curl before it has fully set. This is the biggest factor
          you control.
        </li>
        <li>
          <strong>Your natural lash cycle.</strong> It’s different for everyone,
          and it sets the outer limit on how long any lift can last.
        </li>
        <li>
          <strong>The lift you choose.</strong> See the table above.
        </li>
        <li>
          <strong>Oil-based products.</strong> Oil-based makeup removers can
          fade the tint faster, so switch to an oil-free remover.
        </li>
        <li>
          <strong>Rubbing and sleep position.</strong> Pressing your lashes into
          a pillow every night bends them out of shape over time.
        </li>
      </ul>

      <Callout label="My 48-hour aftercare rules">
        <ul>
          <li>No water, steam or heat, so skip hot showers and saunas</li>
          <li>No mascara or eye makeup</li>
          <li>Hands off: no touching or rubbing your eyes</li>
          <li>Sleep on your back the first night if you can</li>
        </ul>
        <p>
          After that, you’re free to go back to normal. For the full routine,
          read{' '}
          <Link href="/blog/lash-lift-aftercare-tips">
            how to make your lash lift and tint last longer
          </Link>
          .
        </p>
      </Callout>

      <h2 id="how-often">How often can you get a lash lift?</h2>
      <p>
        My rule of thumb is to leave at least 4 weeks after a previous lash lift
        before booking another one. Most clients rebook once the lift has grown
        out, often between 6 and 12 weeks. Cleveland Clinic notes that constant,
        back-to-back chemical treatments are the bigger concern for lash health,
        and an occasional lift is the safer pattern (
        <a
          href="https://health.clevelandclinic.org/are-lash-lifts-safe"
          {...ext}
        >
          Cleveland Clinic
        </a>
        ).
      </p>

      <h2 id="before-you-book">How do I get ready for my appointment?</h2>
      <p>
        A little prep goes a long way, and it means we get straight to the fun
        part:
      </p>
      <ul>
        <li>Arrive with completely clean lashes, no makeup</li>
        <li>Take out your contact lenses</li>
        <li>Stop using lash serums 48 hours before</li>
        <li>Let me know about any eye conditions or sensitivities</li>
      </ul>

      <Callout label="When to wait" tone="dark">
        <p>
          A lash lift isn’t the right choice for everyone. Hold off if you’ve
          had recent eye surgery, have an active eye infection or condition,
          have severe allergies affecting the eye area, are in your first
          trimester of pregnancy, or are having chemotherapy. If you have
          sensitive eyes, mention it when you book.
        </p>
      </Callout>

      <h2 id="book">Ready for your next lift?</h2>
      <p>
        My studio is in West Kelowna, and I see clients from Kelowna, Peachland
        and Lake Country too. To compare the Keratin, BOMB and Korean options
        and book, see{' '}
        <Link href="/lash-lift-and-tint">
          lash lift and tint in West Kelowna
        </Link>
        .
      </p>
    </BlogPostLayout>
  )
}
