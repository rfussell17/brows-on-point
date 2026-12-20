// Written 2026-12-19 from the Facts Master and service pages. Health and aftercare
// wording follows the live service pages; Jamie can review before the publish date.
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'how-long-does-a-lash-lift-last'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const faqs = [
  {
    question: 'How long does a lash lift last?',
    answer:
      'A lash lift and tint typically lasts 6 to 12 weeks. It grows out gradually as your natural lashes shed and are replaced.',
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
]

export default function HowLongDoesALashLiftLastPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'A lash lift and tint typically lasts 6 to 12 weeks. The curl doesn’t wear off so much as grow out, because every lash sheds and is replaced on its own natural cycle. Aftercare in the first 48 hours and the lift you choose both affect where you land in that range.',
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
        A lash lift is one of the lowest-maintenance ways to wake up with
        curled, defined lashes. The most common question before booking is
        simple: how long will it actually last? The short answer is 6 to 12
        weeks. The longer answer explains why, and what you can do to stay at
        the top of that range.
      </p>

      <h2 id="how-long">How long does a lash lift last?</h2>
      <p>
        A lash lift and tint typically lasts 6 to 12 weeks. The lift itself
        doesn’t “drop” on a set date. Instead, each lifted lash eventually sheds
        and a new, straight lash grows in its place. Over a few weeks the mix of
        lifted and new lashes shifts, and that’s when most people decide it’s
        time to rebook.
      </p>

      <h2 id="why-it-grows-out">Why does a lash lift grow out?</h2>
      <p>
        Every eyelash follows its own growth cycle. A review in Aesthetic
        Plastic Surgery estimates the full eyelash cycle at about 5 to 11
        months, with an active growth phase of roughly 1 to 2 months followed by
        a long resting phase (
        <a
          href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3036812"
          target="_blank"
          rel="noopener noreferrer"
        >
          Jones, 2010
        </a>
        ). Because your lashes are all at different points in that cycle, some
        are shed and replaced within weeks of your appointment while others hold
        their curl for longer.
      </p>
      <p>
        That’s also why Cleveland Clinic describes lash lifts as semi-permanent:
        the effect lasts until your natural lashes grow out, and then you’d
        repeat the treatment (
        <a
          href="https://health.clevelandclinic.org/are-lash-lifts-safe"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cleveland Clinic
        </a>
        ).
      </p>

      <h2 id="what-affects-it">
        What makes a lash lift last longer or shorter?
      </h2>
      <ul>
        <li>
          <strong>The first 48 hours.</strong> Water, steam, heat and rubbing
          can relax the curl before it has fully set. This is the single biggest
          factor you control.
        </li>
        <li>
          <strong>Your natural lash cycle.</strong> It’s different for everyone,
          and it sets the outer limit on how long any lift can last.
        </li>
        <li>
          <strong>The lift you choose.</strong> At Brows on Point, the Keratin
          Lash Lift and Tint gives a natural curl with results lasting up to 12
          weeks. The BOMB lift adds extra hold and a more dramatic curl, and the
          Korean lift gives a softer, more relaxed curl.
        </li>
        <li>
          <strong>Oil-based products.</strong> Oil-based makeup removers can
          fade tint faster, so switching to an oil-free remover helps the colour
          hold.
        </li>
        <li>
          <strong>Rubbing and sleep position.</strong> Pressing your lashes into
          a pillow or rubbing your eyes bends them out of shape over time.
        </li>
      </ul>

      <h2 id="aftercare">
        How should I look after a lash lift in the first 48 hours?
      </h2>
      <p>For the first two days after your appointment:</p>
      <ul>
        <li>Avoid water, steam and heat, including hot showers and saunas</li>
        <li>Skip mascara and eye makeup</li>
        <li>Avoid touching or rubbing your eyes</li>
        <li>Sleep on your back the first night if you can</li>
      </ul>
      <p>
        After that window, you can go back to your normal routine. For the full
        routine, see
        <Link href="/blog/lash-lift-aftercare-tips">
          how to make your lash lift and tint last longer
        </Link>
        .
      </p>

      <h2 id="how-often">How often can you get a lash lift?</h2>
      <p>
        Leave at least 4 weeks after a previous lash lift before booking
        another. Most clients rebook once the lift has grown out, often
        somewhere between 6 and 12 weeks. Cleveland Clinic notes that constant,
        back-to-back chemical treatments are the bigger concern for lash health,
        and an occasional lift is the safer pattern (
        <a
          href="https://health.clevelandclinic.org/are-lash-lifts-safe"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cleveland Clinic
        </a>
        ).
      </p>

      <h2 id="who-should-wait">Who should wait before getting a lash lift?</h2>
      <p>
        A lash lift isn’t the right choice for everyone. Hold off if you’ve had
        recent eye surgery, have an active eye infection or condition, have
        severe allergies affecting the eye area, are in your first trimester of
        pregnancy, or are having chemotherapy. If you have sensitive eyes,
        mention it when you book.
      </p>

      <h2 id="book">Booking your next lift</h2>
      <p>
        Brows on Point is a lash and brow studio in West Kelowna, serving
        Kelowna, Peachland and Lake Country. To compare the Keratin, BOMB and
        Korean options and their prices, see
        <Link href="/lash-lift-and-tint">
          lash lift and tint in West Kelowna
        </Link>
        .
      </p>
    </BlogPostLayout>
  )
}
