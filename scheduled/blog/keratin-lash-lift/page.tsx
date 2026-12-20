// Written 2026-12-19, restyled 2026-12-20 in Jamie's first-person voice
// (docs/BLOG-VOICE.md). Facts from the Facts Master and the live service pages.
import {
  Callout,
  CompareTable,
  Photo,
  PullQuote,
  StatRow,
} from '@/components/blog/article'
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'keratin-lash-lift'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const faqs = [
  {
    question: 'What is a keratin lash lift?',
    answer:
      'A keratin lash lift is a lash lift infused with keratin protein. At Brows on Point it gives a natural curl, with results lasting up to 12 weeks.',
  },
  {
    question: 'What is a Korean lash lift?',
    answer:
      'A Korean lash lift uses a Korean technique and specialized product for a softer, more relaxed curl than a dramatic lift.',
  },
  {
    question: 'Which lash lift gives the most curl?',
    answer:
      'At Brows on Point, the BOMB Lash Lift and Tint gives the most dramatic curl, with a biotin-infused formula for extra hold.',
  },
  {
    question: 'Is tint included with every lash lift?',
    answer: 'Yes. Every lash lift option at Brows on Point includes a tint.',
  },
]

export default function KeratinLashLiftPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'All three lash lifts curl and tint your natural lashes. The Keratin lift gives a natural curl and lasts up to 12 weeks. The BOMB lift adds a biotin-infused formula for extra hold and a more dramatic curl. The Korean lift gives a softer, more relaxed curl. The right one depends on your lashes and the look you want.',
        points: [
          'Keratin: natural curl, up to 12 weeks, $80',
          'BOMB: extra hold, more dramatic curl, $70',
          'Korean: softer, relaxed curl, $75',
          'Tint is included with every option',
        ],
      }}
      faqs={faqs}
      relatedPosts={[
        { title: 'Lash Lift and Tint', href: '/lash-lift-and-tint' },
        {
          title: 'How Long Does a Lash Lift Last?',
          href: '/blog/how-long-does-a-lash-lift-last',
        },
        {
          title: 'Lash Lift vs Lash Extensions',
          href: '/blog/lash-lift-vs-lash-extensions',
        },
      ]}
    >
      <p>
        “Lash lift” actually covers a few different techniques, and I offer
        three in my studio: Keratin, BOMB and Korean. They all curl and tint
        your natural lashes, but each one gives a different finish. I created
        this guide because “which one should I get?” comes up at almost every
        lash appointment. Here’s how to pick.
      </p>

      <StatRow
        label="The three lash lifts by price"
        stats={[
          { value: '$80', label: 'Keratin' },
          { value: '$70', label: 'BOMB, my signature' },
          { value: '$75', label: 'Korean' },
          { value: '45–60', label: 'Minutes, any option' },
        ]}
      />

      <h2 id="compare">How do Keratin, BOMB and Korean lifts compare?</h2>
      <CompareTable
        caption="Keratin, BOMB and Korean lash lifts compared"
        columns={['', 'Keratin', 'BOMB', 'Korean']}
        rows={[
          ['The curl', 'Natural', 'Most dramatic', 'Softest, most relaxed'],
          [
            'What’s special',
            'Infused with keratin protein',
            'Biotin-infused formula for extra hold',
            'Korean technique and specialized product',
          ],
          [
            'Best for',
            'Most people, and first-timers',
            'Straight or downward-pointing lashes',
            'An open-eye look that still reads soft',
          ],
          [
            'How long',
            'Results lasting up to 12 weeks',
            '6 to 12 weeks, typical',
            '6 to 12 weeks, typical',
          ],
          ['Tint included', 'Yes', 'Yes', 'Yes'],
          ['Price', '$80', '$70', '$75'],
        ]}
      />

      <h2 id="overview">What do all three lash lifts have in common?</h2>
      <p>
        Every lift follows the same basic steps. I cleanse your lashes, protect
        your lower lashes, and separate and lift your upper lashes over a
        silicone shield. Then the lifting solution, setting solution and tint go
        on. An appointment takes about 45 to 60 minutes, and the aftercare is
        the same for all three: no water, steam, heat or mascara for 48 hours.
      </p>

      <h2 id="keratin">What is a keratin lash lift?</h2>
      <p>
        The <strong>Keratin Lash Lift and Tint</strong> is infused with keratin
        protein. It gives a natural curl and a beautiful, polished result, with
        results lasting up to 12 weeks. It suits most people, and it’s a great
        first lift if you’re not sure what you want yet.
      </p>

      <Photo
        src="/services/lashes/lashes-lift-keratin-before-after-01.jpg"
        caption="Keratin Lash Lift and Tint, before and after."
        square
      />

      <h2 id="bomb">What is the BOMB lash lift?</h2>
      <p>
        The <strong>BOMB Lash Lift and Tint</strong> is my signature treatment.
        I add a biotin-infused formula to the lift for extra hold and a more
        dramatic curl than the Keratin option. If your lashes grow straight or
        point down, or you just want maximum lift, this is the one that will
        make those eyes pop!
      </p>

      <Photo
        src="/services/lashes/lashes-lift-bomb-before-after-03.jpg"
        caption="My signature BOMB Lash Lift and Tint, before and after."
        square
      />

      <PullQuote>
        Want those eyes to pop? Go BOMB. Want the softest, most natural lift?
        Korean is your lift.
      </PullQuote>

      <h2 id="korean">What is a Korean lash lift?</h2>
      <p>
        The <strong>Korean Lash Lift and Tint</strong> uses a Korean lash lift
        technique and specialized product for a gentler, more relaxed curl than
        the BOMB lift. It suits you if you want an “open eye” look that still
        reads as soft and natural. Korean lifts generally use gentler, premium
        formulas and a more detailed technique, which is why the price sits a
        little above the BOMB.
      </p>

      <Callout label="My quick pick guide">
        <ul>
          <li>
            <strong>First lift, not sure?</strong> Keratin
          </li>
          <li>
            <strong>Straight or downward lashes?</strong> BOMB
          </li>
          <li>
            <strong>Want soft and natural?</strong> Korean
          </li>
          <li>
            <strong>Want the longest stretch between visits?</strong> Keratin
          </li>
        </ul>
      </Callout>

      <h2 id="how-long">How long does each lift last?</h2>
      <p>
        Whichever you choose, how long it lasts also depends on your natural
        lash cycle. Eyelashes cycle over roughly 5 to 11 months, so lifted
        lashes are replaced gradually (
        <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3036812" {...ext}>
          Jones, 2010
        </a>
        ). For more on that, read{' '}
        <Link href="/blog/how-long-does-a-lash-lift-last">
          how long a lash lift lasts
        </Link>
        .
      </p>

      <h2 id="safety">Is a lash lift safe for sensitive eyes?</h2>
      <p>
        Cleveland Clinic lists allergic reactions and overprocessing from
        frequent treatments as the main lash lift risks, and recommends a
        trained professional rather than a home kit (
        <a
          href="https://health.clevelandclinic.org/are-lash-lifts-safe"
          {...ext}
        >
          Cleveland Clinic
        </a>
        ).
      </p>
      <Callout label="Before your lift" tone="dark">
        <ul>
          <li>
            Let me know about any eye conditions, allergies or sensitivities
          </li>
          <li>Take your contact lenses out</li>
          <li>Stop lash serums 48 hours before</li>
          <li>Leave at least 4 weeks between lifts</li>
        </ul>
      </Callout>

      <h2 id="book">Not sure which to pick?</h2>
      <p>
        Just ask when you come in. Every appointment starts with a quick
        consultation where we choose your lift and confirm the result you want.
        My studio is in West Kelowna, and I see clients from Kelowna, Peachland
        and Lake Country too. See{' '}
        <Link href="/lash-lift-and-tint">
          lash lift and tint in West Kelowna
        </Link>
        .
      </p>
    </BlogPostLayout>
  )
}
