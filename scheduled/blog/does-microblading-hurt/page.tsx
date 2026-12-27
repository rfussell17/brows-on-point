// Written 2026-12-19, restyled 2026-12-20 in Jamie's first-person voice
// (docs/BLOG-VOICE.md). Facts from the Facts Master and the live service pages.
import { Photo, Timeline } from '@/components/blog/article'
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { PostLink } from '@/components/blog/post-link'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'does-microblading-hurt'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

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
          'Tenderness for about a day afterwards is common',
        ],
      }}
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
        {
          title: 'Microblading Aftercare, Day by Day',
          href: '/blog/microblading-aftercare',
        },
      ]}
    >
      <p>
        It makes total sense to ask: microblading is a cosmetic tattoo. Here’s
        the honest answer: you’ll feel something, but numbing takes the edge
        off, and most people describe pressure rather than sharp pain. Let me
        walk you through each step, and how to make it easier on yourself.
      </p>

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
        ). With numbing in place, Healthline reports that most people feel only
        minor pressure or discomfort (
        <a
          href="https://www.healthline.com/health/does-microblading-hurt"
          {...ext}
        >
          Healthline
        </a>
        ). I reapply the numbing as we go. Everyone’s pain threshold is
        different, so tell me how you’re doing and we’ll go at your pace.
      </p>
      <p>
        It isn’t the same as getting a regular tattoo, either. I use a hand tool
        instead of a tattoo machine, and the pigment stays in the upper layers
        of the skin.
      </p>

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
            body: 'Pressure and a light scratching feeling. You may hear the strokes too, a faint scratching sound close to your ears. That part is absolutely normal.',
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
      <ul>
        <li>
          <strong>Caffeine on the day</strong> can make you jumpier and more
          sensitive.
        </li>
        <li>
          <strong>Alcohol in the 48 hours before</strong> can increase bleeding
          and sensitivity.
        </li>
        <li>
          <strong>Blood thinners</strong> mean more bleeding, which affects both
          comfort and results.
        </li>
        <li>
          <strong>Sunburn or a tan on the brows</strong> leaves the skin already
          tender.
        </li>
        <li>
          <strong>Nerves.</strong> Being tense makes everything feel sharper.
        </li>
      </ul>

      <h3>My prep list for a comfortable appointment</h3>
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
        Some redness is common, and the area can feel tender for about a day (
        <a
          href="https://www.healthline.com/health/does-microblading-hurt"
          {...ext}
        >
          Healthline
        </a>
        ). As your brows heal over the next week or so, they may feel tight or
        itchy. That’s absolutely normal. Just don’t pick or scratch, and follow
        the{' '}
        <PostLink slug="microblading-aftercare">
          microblading aftercare
        </PostLink>{' '}
        I give you.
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
        My studio is in West Kelowna, just across the bridge from Kelowna, and I
        see clients from Peachland and Lake Country too. For pricing and how
        appointments work, see{' '}
        <Link href="/microblading">microblading in Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
