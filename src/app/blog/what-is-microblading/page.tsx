// Restyled 2026-12-27 in Jamie's first-person voice (docs/BLOG-VOICE.md).
// Facts from the Facts Master and the live service pages.
import { Photo } from '@/components/blog/article'
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { PostLink } from '@/components/blog/post-link'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'what-is-microblading'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function WhatIsMicrobladingPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'Microblading is a semi-permanent tattoo technique that draws fine, hair-like strokes into your eyebrows with a hand tool. It suits sparse, uneven or over-tweezed brows, typically lasts 1 to 2 years, and needs a touch-up within 2 months. In my studio it costs $275, plus $100 for the touch-up.',
        points: [
          'Hair-like strokes, made with a fine hand tool',
          'You approve the shape before any pigment goes in',
          'The appointment takes 2 to 2.5 hours',
          'Typically lasts 1 to 2 years',
          'Not suitable during pregnancy or breastfeeding',
        ],
      }}
      relatedPosts={[
        { title: 'Microblading', href: '/microblading' },
        {
          title: 'Microblading vs Powder Brows',
          href: '/blog/microblading-vs-powder-brows',
        },
        {
          title: 'How Long Does Microblading Last?',
          href: '/blog/how-long-does-microblading-last',
        },
        {
          title: 'Does Microblading Hurt?',
          href: '/blog/does-microblading-hurt',
        },
        {
          title: 'Microblading Aftercare, Day by Day',
          href: '/blog/microblading-aftercare',
        },
      ]}
    >
      <p>
        If your eyebrows are sparse, uneven, or never quite grew back after
        years of tweezing, you’ve probably come across microblading. It’s a
        popular treatment, and an easy one to misunderstand. Here’s how it
        works, what to expect at each stage, and who should wait.
      </p>

      <h2 id="what-is-microblading">What is microblading?</h2>
      <p>
        Instead of a tattoo machine, I use a fine hand tool to place pigment in
        thin strokes that follow the direction of your own brow hair. The goal
        is brows that look like real hair, not makeup. It can fill in sparse
        patches, add shape where hair is missing, and rebuild a brow that
        over-tweezing left behind.
      </p>
      <p>
        You may also hear it called brow embroidery, or just a “brow tattoo”.
        It’s one kind of <Link href="/services">permanent makeup</Link>, though
        the name is a little misleading. The pigment sits in the upper layers of
        the skin, so it fades over time instead of staying forever.
      </p>

      <Photo
        src="/blog/jamie/brows-before-after-01.jpg"
        caption="Brows before (top) and after (bottom) in my studio."
        square
      />

      <h2 id="how-it-works">What happens at a microblading appointment?</h2>
      <p>Plan for 2 to 2.5 hours. We don’t rush it.</p>
      <ol>
        <li>
          <strong>Consultation and brow mapping.</strong> I measure your face
          and draw on a shape, using your natural brow as the starting point.
          You approve it before anything else happens.
        </li>
        <li>
          <strong>Numbing.</strong> I apply a topical anesthetic to the area.
        </li>
        <li>
          <strong>Hair strokes.</strong> I place the pigment in fine strokes
          that mimic your natural hair pattern.
        </li>
        <li>
          <strong>Colour check.</strong> I look at the saturation and make any
          adjustments.
        </li>
        <li>
          <strong>Aftercare.</strong> You leave with clear instructions for the
          healing period.
        </li>
      </ol>

      <h2 id="does-it-hurt">Does microblading hurt?</h2>
      <p>
        With numbing, Healthline reports that most people feel only minor
        pressure or discomfort (
        <a
          href="https://www.healthline.com/health/does-microblading-hurt"
          {...ext}
        >
          Healthline
        </a>
        ). Everyone’s pain threshold is different, so if you’re nervous, tell me
        at your consultation.{' '}
        <PostLink slug="does-microblading-hurt">
          Here’s what each step feels like
        </PostLink>
        .
      </p>

      <h2 id="healing">What does microblading look like while it heals?</h2>
      <p>
        Darker, then flaky, then lighter, then settled. A 2025 review in{' '}
        <em>Skin Appendage Disorders</em> describes peeling from around days 3
        to 5 and a fair bit of fading around days 7 to 10 (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          {...ext}
        >
          Shishak and Kuthial, 2025
        </a>
        ). This part is absolutely normal, so please don’t judge your new brows
        on day one, or day ten. While they heal:
      </p>
      <ul>
        <li>Keep the area clean and dry for 7 days</li>
        <li>Use the aftercare product I give you, as directed</li>
        <li>No makeup on your brows for 2 weeks</li>
        <li>No swimming, saunas or heavy sweating</li>
        <li>Keep direct sun off them</li>
      </ul>

      <h2 id="how-long-it-lasts">How long does microblading last?</h2>
      <p>
        Typically 1 to 2 years, depending on your skin and your aftercare. Your
        touch-up, within 2 months of the first appointment, fills in any strokes
        that didn’t hold. After that, a colour refresh brings your brows back
        when they start to look soft. For what speeds up fading, read{' '}
        <PostLink slug="how-long-does-microblading-last">
          how long microblading lasts
        </PostLink>
        .
      </p>

      <h2 id="cost">How much does microblading cost?</h2>
      <p>
        In my studio, microblading is $275, which includes your brow mapping.
        The touch-up is booked separately and costs $100, so plan on $375 in
        total. A $50 booking fee secures your appointment. You can move it to a
        new date once with 24 hours’ notice, but it’s lost if you don’t show up.
      </p>

      <h2 id="vs-other-options">
        How is it different from tinting, powder brows or a regular tattoo?
      </h2>
      <ul>
        <li>
          <strong>Brow tint</strong> colours the hair you already have, and
          holds for 3 to 6 weeks. It’s $25 with{' '}
          <Link href="/brow-tint-and-shape">eyebrow shaping</Link>, so it’s a
          good low-commitment place to start.
        </li>
        <li>
          <strong>Powder brows</strong> use tiny dots of pigment for a soft,
          filled-in finish, and usually hold better on oily skin. See{' '}
          <Link href="/blog/microblading-vs-powder-brows">
            microblading vs powder brows
          </Link>
          .
        </li>
        <li>
          <strong>A regular tattoo</strong> is meant to stay for life.
          Microblading is meant to fade.
        </li>
      </ul>

      <h2 id="who-its-for">Who should wait?</h2>
      <p>
        Microblading isn’t for everyone. Please don’t book if any of these apply
        to you, and ask me first if you’re not sure:
      </p>
      <ul>
        <li>Pregnancy or breastfeeding</li>
        <li>Active skin conditions or uncontrolled autoimmune conditions</li>
        <li>
          Lupus or rheumatoid arthritis, unless it’s controlled and you have a
          doctor’s note
        </li>
        <li>
          Recent chemotherapy, blood-thinning medication, or a history of keloid
          scarring
        </li>
      </ul>

      <h2 id="preparing">How do I prepare?</h2>
      <ul>
        <li>
          Avoid blood thinners for 2 weeks before, unless they’re prescribed
        </li>
        <li>Stop retinol products 2 weeks before</li>
        <li>No chemical peels or Botox in the brow area for 30 days before</li>
        <li>No alcohol for 48 hours before</li>
        <li>No tan or sunburn on the area</li>
        <li>No caffeine on the day</li>
      </ul>

      <h2 id="questions-to-ask">
        What should I ask before choosing a microblading artist?
      </h2>
      <p>Whoever you choose, a good artist will be happy to answer these:</p>
      <ul>
        <li>Will you map my brows first, and can I approve the shape?</li>
        <li>Can I see healed results, not just fresh ones?</li>
        <li>Is the touch-up included, or priced separately?</li>
        <li>
          Is your equipment sterilized, and will you open the blade in front of
          me? Interior Health advises asking (
          <a
            href="https://infotel.ca/newsitem/caution-advised-when-getting-cosmetic-tattoos-interior-health/it36990"
            {...ext}
          >
            Interior Health, via iNFOnews
          </a>
          )
        </li>
      </ul>

      <h2 id="book">Ready to talk through your brows?</h2>
      <p>
        I offer a free 30-minute consultation for permanent makeup. My studio is
        in West Kelowna, just across the bridge from Kelowna, and I see clients
        from Peachland and Lake Country too. See{' '}
        <Link href="/microblading">microblading in Kelowna</Link> for photos and
        booking.
      </p>
    </BlogPostLayout>
  )
}
