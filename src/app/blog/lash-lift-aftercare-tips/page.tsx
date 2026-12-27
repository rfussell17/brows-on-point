// Restyled 2026-12-27 in Jamie's first-person voice (docs/BLOG-VOICE.md).
// Facts from the Facts Master and the live service pages.
import { Photo } from '@/components/blog/article'
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'lash-lift-aftercare-tips'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function LashLiftAftercareTipsPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'For the first 48 hours after a lash lift and tint, keep your lashes away from water, steam and heat, skip mascara and eye makeup, and don’t rub your eyes. After that you can wash, swim and wear mascara as usual. An oil-free makeup remover helps the tint last longer.',
        points: [
          'No water, steam or heat for 48 hours',
          'No mascara or eye makeup for 48 hours',
          'Don’t touch or rub your eyes',
          'Use an oil-free remover from then on',
        ],
      }}
      relatedPosts={[
        { title: 'Lash Lift and Tint', href: '/lash-lift-and-tint' },
        {
          title: 'How Long Does a Lash Lift Last?',
          href: '/blog/how-long-does-a-lash-lift-last',
        },
        {
          title: 'Keratin vs BOMB vs Korean Lash Lift',
          href: '/blog/keratin-lash-lift',
        },
      ]}
    >
      <p>
        Lash lifts are my specialty, and the good news is that looking after one
        is easy. Two careful days, then a couple of small habits. That’s it!
        Here’s what I ask you to do after your appointment, and why.
      </p>

      <Photo
        src="/blog/jamie/lash-lift-closeup-01.jpg"
        caption="A lash lift and tint, fresh from my studio."
        square
      />

      <h2 id="first-48-hours">
        What should I avoid for the first 48 hours after a lash lift?
      </h2>
      <p>
        The lift and tint are still setting for the first two days. Until then:
      </p>
      <ul>
        <li>
          <strong>No water, steam or heat.</strong> That includes hot showers,
          saunas and swimming. They can relax the curl before it has fully set.
        </li>
        <li>
          <strong>No mascara or eye makeup.</strong> Putting it on and taking it
          off both disturb the lashes.
        </li>
        <li>
          <strong>No touching or rubbing.</strong> Pressing on your lashes can
          bend them out of shape.
        </li>
        <li>
          <strong>Sleep on your back the first night if you can.</strong> A
          pillow does the same thing as rubbing.
        </li>
      </ul>

      <h2 id="washing">How do I wash my face without wetting my lashes?</h2>
      <p>
        Clean around your eyes with a damp cloth instead of splashing, and keep
        your face out of the shower spray. It’s only for two days.
      </p>

      <h2 id="after-48-hours">What can I do after 48 hours?</h2>
      <p>
        Go back to normal. Wash your face, swim, work out and wear mascara if
        you want it, though the lift and tint may mean you don’t reach for it as
        often. From here on, do keep your lashes clean. Cleveland Clinic warns
        that letting buildup collect around the lashes can lead to infection (
        <a
          href="https://health.clevelandclinic.org/are-lash-lifts-safe"
          {...ext}
        >
          Cleveland Clinic
        </a>
        ).
      </p>

      <h2 id="last-longer">How do I make my lash lift last longer?</h2>
      <ul>
        <li>
          <strong>Switch to an oil-free makeup remover.</strong> Oil-based ones
          fade the tint faster.
        </li>
        <li>
          <strong>Be gentle taking makeup off.</strong> Wipe, don’t scrub.
        </li>
        <li>
          <strong>Try not to sleep face down.</strong> Night after night, it
          pushes your lashes out of shape.
        </li>
      </ul>
      <p>
        Even with perfect aftercare, a lift grows out. Your lashes shed and
        regrow on their own cycle (
        <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3036812" {...ext}>
          Jones, 2010
        </a>
        ), so most lifts last somewhere between 6 and 12 weeks. I explain why in{' '}
        <Link href="/blog/how-long-does-a-lash-lift-last">
          how long a lash lift lasts
        </Link>
        .
      </p>

      <h2 id="when-to-worry">When should I get my eyes checked?</h2>
      <p>
        Redness, swelling or a rash around your eyes can be signs of an allergic
        reaction. If you notice any of those, contact me and see a doctor. Don’t
        wait to see if it settles.
      </p>

      <h2 id="book">Due for a new lift?</h2>
      <p>
        Leave at least 4 weeks between lifts. My studio is in West Kelowna, just
        across the bridge from Kelowna, and I see clients from Peachland and
        Lake Country too. To compare the Keratin, BOMB and Korean options, see{' '}
        <Link href="/lash-lift-and-tint">lash lift and tint in Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
