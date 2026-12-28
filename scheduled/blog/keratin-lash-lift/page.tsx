// Written 2026-12-19, restyled 2026-12-20 in Jamie's first-person voice
// (docs/BLOG-VOICE.md). Facts from the Facts Master and the live service pages.
import { CompareTable, Photo } from '@/components/blog/article'
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'keratin-lash-lift'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function KeratinLashLiftPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'All three lash lifts curl and tint your natural lashes and typically last 6 to 12 weeks. The Keratin lift gives a natural curl. The BOMB lift adds a biotin-infused formula for extra hold and a more dramatic curl. The Korean lift gives a softer, more relaxed curl. Choose by the look you want.',
        points: [
          'Keratin: natural curl, $80',
          'BOMB: extra hold, more dramatic curl, $75',
          'Korean: softer, relaxed curl, $85',
          'Tint is included with every option',
        ],
      }}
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
        Lash lifts are my specialty, and I offer three: Keratin, BOMB and
        Korean. They all curl and tint your natural lashes, but each one gives a
        different finish. If you’re not sure which to book, here’s how to pick.
      </p>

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
            'Choose it for',
            'A natural, polished look',
            'The most lift and drama',
            'A soft, open-eye look',
          ],
          [
            'Typically lasts',
            '6 to 12 weeks',
            '6 to 12 weeks',
            '6 to 12 weeks',
          ],
          ['Tint included', 'Yes', 'Yes', 'Yes'],
          ['Price', '$80', '$75', '$85'],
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
        protein. It gives a natural curl and a polished result. If you want
        people to notice your eyes and not your lash lift, start here.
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
        dramatic curl than the Keratin option. If you want maximum lift, this is
        the one to make those eyes pop!
      </p>

      <Photo
        src="/services/lashes/lashes-lift-bomb-before-after-03.jpg"
        caption="My signature BOMB Lash Lift and Tint, before and after."
        square
      />

      <h2 id="korean">What is a Korean lash lift?</h2>
      <p>
        The <strong>Korean Lash Lift and Tint</strong> uses a Korean lash lift
        technique and specialized product for a gentler, more relaxed curl than
        the BOMB lift. It suits you if you want an “open eye” look that still
        reads as soft and natural.
      </p>

      <h2 id="how-long">Does one lift last longer than the others?</h2>
      <p>
        Not by enough to choose on that alone. All three typically last 6 to 12
        weeks, and your own lash cycle has a big say in where you land.
        Eyelashes cycle over roughly 5 to 11 months, so lifted lashes are
        replaced gradually (
        <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3036812" {...ext}>
          Jones, 2010
        </a>
        ). For more on that, read{' '}
        <Link href="/blog/how-long-does-a-lash-lift-last">
          how long a lash lift lasts
        </Link>
        .
      </p>

      <h2 id="safety">What if I have sensitive eyes?</h2>
      <p>
        Tell me before you book, and we’ll talk about whether a lift is right
        for you. Cleveland Clinic lists allergic reactions and overprocessing
        from frequent treatments among the lash lift risks, and notes that a
        patch test can help predict a reaction but doesn’t guarantee one (
        <a
          href="https://health.clevelandclinic.org/are-lash-lifts-safe"
          {...ext}
        >
          Cleveland Clinic
        </a>
        ).
      </p>
      <h3>Before your lift</h3>
      <ul>
        <li>
          Let me know about any eye conditions, allergies or sensitivities
        </li>
        <li>Take your contact lenses out</li>
        <li>Stop lash serums 48 hours before</li>
        <li>Leave at least 4 weeks between lifts</li>
      </ul>

      <h2 id="book">Not sure which to pick?</h2>
      <p>
        Just ask when you come in. Every appointment starts with a quick
        consultation where we choose your lift and confirm the result you want.
        My studio is in West Kelowna, just across the bridge from Kelowna, and I
        see clients from Peachland and Lake Country too. See{' '}
        <Link href="/lash-lift-and-tint">lash lift and tint in Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
