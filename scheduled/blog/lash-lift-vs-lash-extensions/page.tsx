// Written 2026-12-19, restyled 2026-12-20 in Jamie's first-person voice
// (docs/BLOG-VOICE.md). Facts from the Facts Master and the live service pages.
import {
  Callout,
  CompareTable,
  PhotoPair,
  PullQuote,
  StatRow,
} from '@/components/blog/article'
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'lash-lift-vs-lash-extensions'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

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
        Lash lifts and lash extensions promise the same thing: lashes that look
        great without mascara. They get there in very different ways, with very
        different upkeep. I only do lifts in my studio, and I’ll be upfront
        about why, but extensions are the right call for some people. Here’s how
        to choose.
      </p>

      <StatRow
        label="Lash lift compared with extensions"
        stats={[
          { value: '6–12 wks', label: 'A lash lift lasts' },
          { value: '0', label: 'Fills needed for a lift' },
          { value: '2–3 wks', label: 'Typical extension fills' },
          { value: '$70', label: 'Lifts start at' },
        ]}
      />

      <h2 id="difference">
        What is the difference between a lash lift and extensions?
      </h2>
      <p>
        A <strong>lash lift</strong> uses a lifting and setting solution to curl
        your natural lashes upward from the root, and in my studio a tint is
        always included to darken them. Nothing is added. It’s your own lashes,
        lifted and defined.
      </p>
      <p>
        <strong>Lash extensions</strong> are individual synthetic lashes glued
        onto your natural lashes, one by one or in small fans. They add length
        and volume your lashes don’t have on their own.
      </p>

      <CompareTable
        caption="Lash lift compared with lash extensions"
        columns={['', 'Lash lift and tint', 'Lash extensions']}
        rows={[
          [
            'What it is',
            'Your own lashes, curled and tinted',
            'Synthetic lashes glued to yours',
          ],
          ['Adds length?', 'No, it curls what you have', 'Yes'],
          [
            'How long it lasts',
            '6 to 12 weeks',
            'Until fills, usually every 2 to 3 weeks',
          ],
          [
            'Daily routine',
            'Back to normal after 48 hours',
            'Most people change how they wash, sleep and remove makeup',
          ],
          [
            'Main risks',
            'Allergic reaction, overprocessing if repeated too often',
            'Adhesive reactions, eye irritation, lash loss from weight',
          ],
          [
            'At Brows on Point',
            'Keratin $80, BOMB $70, Korean $75',
            'Not offered',
          ],
        ]}
      />

      <h2 id="look">Which looks more natural?</h2>
      <p>
        A lash lift looks like your own lashes on a very good day, because
        that’s exactly what it is. Extensions can be natural or dramatic, but
        they always add something. Cleveland Clinic points out that a lift
        doesn’t add length or thickness, it curls what you have (
        <a
          href="https://health.clevelandclinic.org/are-lash-lifts-safe"
          {...ext}
        >
          Cleveland Clinic
        </a>
        ). If your natural lashes are short or very sparse, extensions will make
        a bigger visual change.
      </p>

      <PhotoPair
        photos={[
          {
            src: '/services/lashes/lashes-lift-bomb-before-after-02.jpg',
            caption: 'BOMB Lash Lift and Tint on natural lashes.',
          },
          {
            src: '/services/lashes/lashes-lift-keratin-before-after-02.jpg',
            caption: 'Keratin Lash Lift and Tint on natural lashes.',
          },
        ]}
      />

      <h2 id="upkeep">Which is lower maintenance?</h2>
      <p>
        This is where a lift really shines. It lasts about 6 to 12 weeks with no
        fills in between, and after the first 48 hours you can wash, swim and
        sleep normally. With extensions, the American Academy of Ophthalmology
        notes that reapplication usually happens every 2 to 3 weeks (
        <a href="https://eyewiki.aao.org/Eyelash_Extensions" {...ext}>
          AAO EyeWiki
        </a>
        ).
      </p>

      <PullQuote>
        A lash lift looks like your own lashes on a very good day, because
        that’s exactly what it is.
      </PullQuote>

      <h2 id="safety">What about eye safety?</h2>
      <p>
        Any treatment near the eye deserves care. For extensions, the American
        Academy of Ophthalmology lists allergic reactions to the adhesive,
        irritation of the eye surface, and lash loss from the weight of the
        extensions as known complications (
        <a href="https://eyewiki.aao.org/Eyelash_Extensions" {...ext}>
          AAO EyeWiki
        </a>
        ). For lash lifts, Cleveland Clinic lists allergic reactions and
        overprocessing from too-frequent treatments as the main risks, and
        recommends a trained professional rather than a DIY kit (
        <a
          href="https://health.clevelandclinic.org/are-lash-lifts-safe"
          {...ext}
        >
          Cleveland Clinic
        </a>
        ). That’s why I leave at least 4 weeks between lifts.
      </p>

      <Callout label="Before any lash appointment">
        <ul>
          <li>
            Tell your artist about any eye conditions, allergies or
            sensitivities
          </li>
          <li>Take your contact lenses out</li>
          <li>Arrive with clean lashes and no makeup</li>
          <li>If you have extensions, have them fully removed before a lift</li>
        </ul>
      </Callout>

      <h2 id="cost">Which costs less over time?</h2>
      <p>
        A lash lift is a single appointment every 6 to 12 weeks, starting at $70
        in my studio for the BOMB lift. Extensions usually mean a full set plus
        fills every few weeks, so the yearly cost tends to be higher.
      </p>

      <h2 id="who-suits">Who is a lash lift best for?</h2>
      <ul>
        <li>
          You have average or long natural lashes that grow straight or downward
        </li>
        <li>You want to ditch the curler and mascara</li>
        <li>You don’t want to book fills every few weeks</li>
        <li>You swim, hit the gym, or just want a low-fuss routine</li>
      </ul>
      <p>
        If that sounds like you, a lift will make those eyes pop with your own
        lashes. If your lashes are very short or sparse and you want real
        length, extensions from a trained artist are the better fit.
      </p>

      <h2 id="book">Want to try a lift?</h2>
      <p>
        My lash and brow studio is in West Kelowna, and I see clients from
        Kelowna, Peachland and Lake Country too. To compare the three lift
        options, see{' '}
        <Link href="/lash-lift-and-tint">
          lash lift and tint in West Kelowna
        </Link>
        .
      </p>
    </BlogPostLayout>
  )
}
