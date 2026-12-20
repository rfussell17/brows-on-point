// Written 2026-12-19 from the Facts Master and service pages. Health and aftercare
// wording follows the live service pages; Jamie can review before the publish date.
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'what-is-permanent-eyeliner'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const faqs = [
  {
    question: 'What is permanent eyeliner?',
    answer:
      'Permanent eyeliner is a cosmetic tattoo that places pigment along the lash line. A subtle lash line enhancement makes lashes look thicker without a visible line of makeup.',
  },
  {
    question: 'How long does permanent eyeliner last?',
    answer:
      'Permanent eyeliner typically lasts 2 to 3 years before it needs a colour refresh, depending on your skin and sun exposure.',
  },
  {
    question: 'Does permanent eyeliner hurt?',
    answer:
      'A topical anesthetic is applied before pigment goes in. Most people feel pressure and some sensitivity rather than sharp pain.',
  },
  {
    question: 'Can I wear contact lenses during permanent eyeliner?',
    answer:
      'No. Contact lenses need to come out before the treatment. Bring your glasses to wear home.',
  },
]

export default function WhatIsPermanentEyelinerPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'Permanent eyeliner is a cosmetic tattoo placed along the lash line, so you get a soft line that stays put through swimming, workouts and long days. It typically lasts 2 to 3 years, takes about 1.5 to 2 hours, and needs a touch-up within about 2 months.',
        points: [
          'A thin line tattooed where your lashes grow',
          'Lasts about 2 to 3 years',
          'Appointment takes 1.5 to 2 hours',
          'No eye makeup for 2 weeks while it heals',
        ],
      }}
      faqs={faqs}
      relatedPosts={[
        { title: 'Permanent Eyeliner', href: '/permanent-eyeliner' },
        {
          title: 'Microblading vs Powder Brows',
          href: '/blog/microblading-vs-powder-brows',
        },
      ]}
    >
      <p>
        If you line your eyes every day, or you’d like your lashes to look
        fuller without mascara, permanent eyeliner is worth a look. Here’s what
        it is, what the appointment involves and what to expect while it heals.
      </p>

      <h2 id="what-is-it">What is permanent eyeliner?</h2>
      <p>
        Permanent eyeliner is a cosmetic tattoo placed along the lash line. The
        most natural version is a <strong>lash line enhancement</strong>: a thin
        line of pigment tattooed in between and along the base of your upper
        lashes, so your lashes look thicker and your eyes look more defined,
        without an obvious line of makeup. Liner can also be added along the
        lower lash line.
      </p>
      <p>
        Because it’s a tattoo, it stays put through swimming, workouts and long
        days.
      </p>

      <h2 id="how-it-works">How does a permanent eyeliner appointment work?</h2>
      <p>An appointment takes about 1.5 to 2 hours:</p>
      <ol>
        <li>
          A consultation on the look you want and the thickness of the line
        </li>
        <li>A topical anesthetic to numb the area</li>
        <li>Pigment placed along the lash line</li>
        <li>Aftercare instructions before you leave</li>
      </ol>

      <h2 id="prepare">How do I prepare?</h2>
      <ul>
        <li>
          Avoid blood thinners for 2 weeks before, unless they’re prescribed
        </li>
        <li>No alcohol for 48 hours before your appointment</li>
        <li>Remove contact lenses before treatment, and bring your glasses</li>
        <li>Mention any eye conditions or sensitivities when you book</li>
      </ul>

      <h2 id="healing">What does healing look like?</h2>
      <p>
        Some swelling right after the appointment is normal around the eyes.
        During healing:
      </p>
      <ul>
        <li>Keep the area clean and dry for 7 days</li>
        <li>Avoid eye makeup for 2 weeks</li>
        <li>Skip swimming and saunas while it heals</li>
        <li>Come back for your touch-up within 2 months</li>
      </ul>
      <p>
        The touch-up fills any spots where pigment didn’t hold evenly, which is
        a normal part of any cosmetic tattoo.
      </p>

      <h2 id="how-long">How long does permanent eyeliner last?</h2>
      <p>
        Permanent eyeliner typically lasts 2 to 3 years. Like all cosmetic
        tattoos, it fades gradually, and sun exposure and skincare affect how
        quickly.
      </p>

      <h2 id="who-should-wait">Who should wait?</h2>
      <p>
        Permanent eyeliner isn’t suitable during pregnancy or breastfeeding,
        with active skin conditions or uncontrolled autoimmune conditions, after
        recent chemotherapy, while taking blood thinners, or with a history of
        keloid scarring. Lupus or rheumatoid arthritis needs to be controlled
        and cleared with a doctor’s note first.
      </p>
      <p>
        Because the eye area is delicate, the FDA advises stopping any eye
        product that causes irritation and seeing a doctor if it continues (
        <a
          href="https://www.fda.gov/cosmetics/cosmetic-products/eye-cosmetic-safety"
          target="_blank"
          rel="noopener noreferrer"
        >
          FDA
        </a>
        ). The same applies after a cosmetic tattoo: if irritation doesn’t
        settle, get it checked.
      </p>

      <h2 id="choosing">How do I choose an artist?</h2>
      <p>
        Ask to see healed eyeliner work, not just fresh photos. Interior Health
        also advises confirming that equipment is sterilized, that single-use
        tools are opened in front of you, and that the studio has been inspected
        (
        <a
          href="https://infotel.ca/newsitem/caution-advised-when-getting-cosmetic-tattoos-interior-health/it36990"
          target="_blank"
          rel="noopener noreferrer"
        >
          Interior Health, via iNFOnews
        </a>
        ).
      </p>

      <h2 id="book">Ready to book?</h2>
      <p>
        Brows on Point offers upper lash line enhancement and lower eyeliner in
        West Kelowna, for clients across Kelowna, Peachland and Lake Country.
        For options and pricing, see
        <Link href="/permanent-eyeliner">
          permanent eyeliner in West Kelowna
        </Link>
        .
      </p>
    </BlogPostLayout>
  )
}
