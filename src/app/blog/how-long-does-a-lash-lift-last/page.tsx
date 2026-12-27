// Written 2026-12-19, restyled 2026-12-20 in Jamie's first-person voice
// (docs/BLOG-VOICE.md). Facts from the Facts Master and the live service pages.
import { CompareTable, PhotoPair } from '@/components/blog/article'
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { PostLink } from '@/components/blog/post-link'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'how-long-does-a-lash-lift-last'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function HowLongDoesALashLiftLastPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'A lash lift and tint typically lasts 6 to 12 weeks. The curl doesn’t wear off so much as grow out, because every lash sheds and is replaced on its own natural cycle. Your own lash cycle and your aftercare in the first 48 hours decide where you land in that range.',
        points: [
          'Typical result: 6 to 12 weeks',
          'The lift grows out with your natural lash cycle',
          'The first 48 hours of aftercare matter most',
          'Wait at least 4 weeks between lifts',
        ],
      }}
      relatedPosts={[
        { title: 'Lash Lift and Tint', href: '/lash-lift-and-tint' },
        {
          title: 'Lash Lift Aftercare: How to Make Yours Last Longer',
          href: '/blog/lash-lift-aftercare-tips',
        },
        {
          title: 'Keratin vs BOMB vs Korean Lash Lift',
          href: '/blog/keratin-lash-lift',
        },
        {
          title: 'Lash Lift vs Lash Extensions',
          href: '/blog/lash-lift-vs-lash-extensions',
        },
      ]}
    >
      <p>
        Lash lifts are my specialty, so let’s settle this one properly. Here’s
        the honest answer: a lash lift and tint typically lasts{' '}
        <strong>6 to 12 weeks</strong>. Where you land in that range comes down
        mostly to your natural lash cycle and what you do in the first two days
        after your appointment.
      </p>

      <h2 id="when-to-rebook">How do I know when my lift is done?</h2>
      <p>
        A lash lift doesn’t “drop” on a set date. Each lifted lash eventually
        sheds, and a new, straight lash grows in its place. Over a few weeks the
        mix of lifted and new lashes shifts, and that’s when you’ll notice it’s
        time to rebook.
      </p>
      <p>
        So if your friend’s lift lasted 12 weeks and yours looks ready at 7,
        that’s not a bad lift. It’s just your lashes doing their own thing.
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

      <ul>
        <li>
          <strong>Day 0: Fresh lift and tint.</strong> Lashes are lifted from
          the root and tinted. This is your “I woke up like this!” moment.
        </li>
        <li>
          <strong>Days 1 to 2: The curl is still setting.</strong> No water,
          steam, heat or rubbing. This window matters most.
        </li>
        <li>
          <strong>Weeks 3 to 6: New lashes start to show.</strong> A few
          straight new lashes grow in among the lifted ones. Totally normal.
        </li>
        <li>
          <strong>Weeks 6 to 12: Time to rebook.</strong> Enough lashes have
          cycled through that the lift looks mixed.
        </li>
      </ul>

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

      <h2 id="which-lift">Which lash lift lasts the longest?</h2>
      <p>
        There’s no clear winner. All three of my lifts typically last 6 to 12
        weeks, so choose by the curl you want. Every one of them includes a
        tint.
      </p>

      <CompareTable
        caption="Brows on Point lash lift options compared"
        columns={['Lift', 'The look', 'Good to know', 'Price']}
        rows={[
          [
            'Keratin Lash Lift and Tint',
            'A natural curl and a beautiful result',
            'Infused with keratin protein.',
            '$80',
          ],
          [
            'BOMB Lash Lift and Tint',
            'My signature. A more dramatic curl',
            'A biotin-infused formula added for extra hold.',
            '$75',
          ],
          [
            'Korean Lash Lift and Tint',
            'A gentler, more relaxed curl',
            'A Korean technique and specialized product.',
            '$85',
          ],
        ]}
      />

      <p>
        If you’re on the fence, tell me what you want to see in the mirror. Want
        those eyes to pop? Go BOMB. Want the softest, most “are those even
        done?” look? Korean is your lift. Somewhere in between? Keratin. I
        compare them in{' '}
        <PostLink slug="keratin-lash-lift">
          Keratin vs BOMB vs Korean lash lifts
        </PostLink>
        .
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
          <strong>Oil-based products.</strong> Oil-based makeup removers can
          fade the tint faster, so switch to an oil-free remover.
        </li>
        <li>
          <strong>Rubbing and sleep position.</strong> Pressing your lashes into
          a pillow every night bends them out of shape over time.
        </li>
      </ul>

      <h3>My 48-hour aftercare rules</h3>
      <ul>
        <li>No water, steam or heat, so skip hot showers and saunas</li>
        <li>No mascara or eye makeup</li>
        <li>Hands off: no touching or rubbing your eyes</li>
        <li>Sleep on your back the first night if you can</li>
      </ul>
      <p>
        After that, you’re free to go back to normal. For the full routine, read
        my{' '}
        <Link href="/blog/lash-lift-aftercare-tips">
          lash lift aftercare guide
        </Link>
        .
      </p>

      <h2 id="how-often">How often can you get a lash lift?</h2>
      <p>
        My rule of thumb is to leave at least 4 weeks after a previous lash lift
        before booking another one, and there’s no rush if yours still looks
        good. Cleveland Clinic notes that constant, back-to-back treatments are
        the bigger concern for lash health, not an occasional lift (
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

      <h3>When to wait</h3>
      <p>
        A lash lift isn’t the right choice for everyone. Hold off if you’ve had
        recent eye surgery, have an active eye infection or condition, have
        severe allergies affecting the eye area, are in your first trimester of
        pregnancy, or are having chemotherapy. If you have sensitive eyes,
        mention it when you book.
      </p>

      <h2 id="book">Ready for your next lift?</h2>
      <p>
        My studio is in West Kelowna, just across the bridge from Kelowna, and I
        see clients from Peachland and Lake Country too. To compare the Keratin,
        BOMB and Korean options and book, see{' '}
        <Link href="/lash-lift-and-tint">lash lift and tint in Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
