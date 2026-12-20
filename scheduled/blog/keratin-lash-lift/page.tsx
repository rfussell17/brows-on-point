// Written 2026-12-19 from the Facts Master and service pages. Health and aftercare
// wording follows the live service pages; Jamie can review before the publish date.
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'keratin-lash-lift'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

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
        “Lash lift” covers a few different techniques. At Brows on Point there
        are three: Keratin, BOMB and Korean. They all curl and tint your natural
        lashes, but the finish is different. Here’s how to pick.
      </p>

      <h2 id="overview">What do all three lash lifts have in common?</h2>
      <p>
        Every lift follows the same basic steps: your lashes are cleansed, your
        lower lashes are protected, and your upper lashes are separated and
        lifted over a silicone shield. A lifting solution, setting solution and
        tint follow. An appointment takes about 45 to 60 minutes, and the
        aftercare is the same for all three: no water, steam, heat or mascara
        for 48 hours.
      </p>

      <h2 id="keratin">What is a keratin lash lift?</h2>
      <p>
        The <strong>Keratin Lash Lift and Tint</strong> is infused with keratin
        protein. It gives a natural curl and a polished result, with results
        lasting up to 12 weeks. It’s $80. It suits most people, and it’s a good
        first lift if you’re not sure what you want.
      </p>

      <h2 id="bomb">What is the BOMB lash lift?</h2>
      <p>
        The <strong>BOMB Lash Lift and Tint</strong> is Brows on Point’s
        signature treatment. A biotin-infused formula is added to the lift for
        extra hold and a more dramatic curl than the Keratin option. It’s $70.
        It suits straight or downward-pointing lashes and anyone who wants
        maximum lift.
      </p>

      <h2 id="korean">What is a Korean lash lift?</h2>
      <p>
        The <strong>Korean Lash Lift and Tint</strong> uses a Korean lash lift
        technique and specialized product for a gentler, more relaxed curl than
        the BOMB lift. It’s $75. It suits people who want an “open eye” look
        that still reads as soft and natural.
      </p>

      <h2 id="compare">How do they compare at a glance?</h2>
      <ul>
        <li>
          <strong>Most natural:</strong> Keratin or Korean
        </li>
        <li>
          <strong>Most dramatic curl:</strong> BOMB
        </li>
        <li>
          <strong>Softest curl:</strong> Korean
        </li>
        <li>
          <strong>Longest stated result:</strong> Keratin, up to 12 weeks
        </li>
      </ul>
      <p>
        Whichever you choose, how long it lasts also depends on your natural
        lash cycle. Eyelashes cycle over roughly 5 to 11 months, so lifted
        lashes are replaced gradually (
        <a
          href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3036812"
          target="_blank"
          rel="noopener noreferrer"
        >
          Jones, 2010
        </a>
        ). For more on that, see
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
          target="_blank"
          rel="noopener noreferrer"
        >
          Cleveland Clinic
        </a>
        ). Mention any eye conditions, allergies or sensitivities when you book,
        remove contact lenses before treatment, and leave at least 4 weeks
        between lifts.
      </p>

      <h2 id="book">Not sure which to pick?</h2>
      <p>
        Ask at the start of your appointment: the consultation is where you
        choose the lift and confirm the result you want. Brows on Point is a
        lash and brow studio in West Kelowna, serving Kelowna, Peachland and
        Lake Country. See
        <Link href="/lash-lift-and-tint">
          lash lift and tint in West Kelowna
        </Link>
        .
      </p>
    </BlogPostLayout>
  )
}
