// Written 2026-12-19 from the Facts Master and service pages. Health and aftercare
// wording follows the live service pages; Jamie can review before the publish date.
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'lash-lift-vs-lash-extensions'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const faqs = [
  {
    question: 'Is a lash lift better than extensions?',
    answer:
      'Neither is better for everyone. A lash lift suits people who want low upkeep and a natural look using their own lashes. Extensions suit people who want added length or volume and don’t mind regular fills.',
  },
  {
    question: 'Does a lash lift damage your lashes?',
    answer:
      'An occasional lash lift from a trained professional is a common, low-risk treatment. Repeated back-to-back chemical treatments are the bigger concern, so leave at least 4 weeks between lifts.',
  },
  {
    question: 'Can I get a lash lift if I have extensions?',
    answer:
      'Extensions need to be fully removed and your natural lashes clean before a lash lift.',
  },
  {
    question: 'Does Brows on Point do lash extensions?',
    answer:
      'No. Brows on Point offers lash lifts and lash tinting for natural lashes, not extensions.',
  },
]

export default function LashLiftVsLashExtensionsPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'A lash lift curls and tints your natural lashes and lasts about 6 to 12 weeks with no fills. Lash extensions glue synthetic lashes onto your own for extra length and volume, but need fills every 2 to 3 weeks. If you have decent natural length and want low upkeep, a lift is usually the simpler choice.',
        points: [
          'Lash lift: your own lashes, curled and tinted',
          'Extensions: added length and volume, more upkeep',
          'Lift lasts 6 to 12 weeks with no fills',
          'Extensions usually need fills every 2 to 3 weeks',
        ],
      }}
      faqs={faqs}
      relatedPosts={[
        { title: 'Lash Lift and Tint', href: '/lash-lift-and-tint' },
        {
          title: 'How Long Does a Lash Lift Last?',
          href: '/blog/how-long-does-a-lash-lift-last',
        },
      ]}
    >
      <p>
        Both lash lifts and lash extensions promise the same thing: lashes that
        look great without mascara. They get there in very different ways, with
        different upkeep. Here’s how to choose.
      </p>

      <h2 id="difference">
        What is the difference between a lash lift and extensions?
      </h2>
      <p>
        A <strong>lash lift</strong> uses a lifting and setting solution to curl
        your natural lashes upward from the root, usually with a tint to darken
        them. Nothing is added: it’s your own lashes, lifted and defined.
      </p>
      <p>
        <strong>Lash extensions</strong> are individual synthetic lashes glued
        onto your natural lashes, one by one or in small fans. They add length
        and volume your lashes don’t have on their own.
      </p>

      <h2 id="look">Which looks more natural?</h2>
      <p>
        A lash lift looks like your own lashes on a very good day, because
        that’s what it is. Extensions can be natural or dramatic, but they
        always add something. Cleveland Clinic points out that a lift doesn’t
        add length or thickness, it curls what you have (
        <a
          href="https://health.clevelandclinic.org/are-lash-lifts-safe"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cleveland Clinic
        </a>
        ). If your natural lashes are short or very sparse, extensions will make
        a bigger visual change.
      </p>

      <h2 id="upkeep">Which is lower maintenance?</h2>
      <ul>
        <li>
          <strong>Lash lift:</strong> lasts about 6 to 12 weeks, with no fills
          in between. After the first 48 hours you can wash, swim and sleep
          normally.
        </li>
        <li>
          <strong>Extensions:</strong> the American Academy of Ophthalmology
          notes that reapplication usually happens every 2 to 3 weeks (
          <a
            href="https://eyewiki.aao.org/Eyelash_Extensions"
            target="_blank"
            rel="noopener noreferrer"
          >
            AAO EyeWiki
          </a>
          ). Most people also adjust how they wash their face, sleep and remove
          makeup.
        </li>
      </ul>

      <h2 id="safety">What about eye safety?</h2>
      <p>
        Any treatment near the eye deserves care. For extensions, the American
        Academy of Ophthalmology lists allergic reactions to the adhesive,
        irritation of the eye surface, and lash loss from the weight of the
        extensions as known complications (
        <a
          href="https://eyewiki.aao.org/Eyelash_Extensions"
          target="_blank"
          rel="noopener noreferrer"
        >
          AAO EyeWiki
        </a>
        ). For lash lifts, Cleveland Clinic lists allergic reactions and
        overprocessing from too-frequent treatments as the main risks, and
        recommends a trained professional rather than a DIY kit (
        <a
          href="https://health.clevelandclinic.org/are-lash-lifts-safe"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cleveland Clinic
        </a>
        ).
      </p>
      <p>
        Either way, tell your lash artist about any eye conditions, allergies or
        sensitivities, and take contact lenses out before the appointment.
      </p>

      <h2 id="cost">Which costs less over time?</h2>
      <p>
        A lash lift is a single appointment every 6 to 12 weeks. At Brows on
        Point a lash lift and tint starts at $70, with Keratin, BOMB and Korean
        options. Extensions usually involve a full set plus fills every few
        weeks, so the yearly cost tends to be higher.
      </p>

      <h2 id="who-suits">Who is a lash lift best for?</h2>
      <ul>
        <li>
          People with average or long natural lashes that grow straight or
          downward
        </li>
        <li>Anyone who wants to skip the curler and mascara</li>
        <li>People who don’t want to book fills every few weeks</li>
        <li>Swimmers, gym-goers and anyone who rubs their eyes</li>
      </ul>

      <h2 id="book">Want to try a lift?</h2>
      <p>
        Brows on Point is a lash and brow studio in West Kelowna, serving
        Kelowna, Peachland and Lake Country. To compare lift options and prices,
        see
        <Link href="/lash-lift-and-tint">
          lash lift and tint in West Kelowna
        </Link>
        .
      </p>
    </BlogPostLayout>
  )
}
