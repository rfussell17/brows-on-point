// Written 2026-12-19, restyled 2026-12-20 in Jamie's first-person voice
// (docs/BLOG-VOICE.md). Facts from the Facts Master and the live service pages.
import {
  Callout,
  CompareTable,
  Photo,
  PullQuote,
  StatRow,
  Timeline,
} from '@/components/blog/article'
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'what-is-permanent-eyeliner'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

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
        If you line your eyes every single day, or you’d love your lashes to
        look fuller without mascara, permanent eyeliner is worth a look. It’s
        one of my favourite quiet upgrades: nobody can quite tell what you’ve
        had done, they just notice your eyes look more awake. Here’s what it is,
        what the appointment involves, and what to expect while it heals.
      </p>

      <StatRow
        label="Permanent eyeliner at a glance"
        stats={[
          { value: '2–3 yrs', label: 'Typically lasts' },
          { value: '1.5–2 hrs', label: 'Appointment time' },
          { value: '7 days', label: 'Keep it clean and dry' },
          { value: '2 wks', label: 'No eye makeup' },
        ]}
      />

      <h2 id="what-is-it">What is permanent eyeliner?</h2>
      <p>
        Permanent eyeliner is a cosmetic tattoo placed along the lash line. By
        tattooing a thin line in where your lashes grow, I create a soft, subtle
        liner for everyday wear. It stays put through swimming, workouts, and
        every day in between.
      </p>

      <Photo
        src="/services/permanent-makeup/permanent-makeup-eyeliner-closeup-01.jpg"
        caption="A subtle upper lash line enhancement."
      />

      <h2 id="options">Which eyeliner option is right for me?</h2>
      <p>
        I offer two options, and you can book them together if you want both.
      </p>
      <CompareTable
        caption="Permanent eyeliner options at Brows on Point"
        columns={['Option', 'Where it goes', 'The look']}
        rows={[
          [
            'Upper Lash Line Enhancement',
            'Tattooed along and between your upper lashes',
            'Thicker-looking lashes and more defined eyes, with no obvious line of makeup',
          ],
          [
            'Lower Eyeliner',
            'Along the lower lash line, on its own',
            'More definition under the eye',
          ],
        ]}
      />
      <p>
        If you’re on the fence, start with the upper lash line. It’s the most
        natural version, and you can always add the lower line later.
      </p>

      <PullQuote>
        Nobody can quite tell what you’ve had done. They just notice your eyes
        look more awake.
      </PullQuote>

      <h2 id="how-it-works">How does a permanent eyeliner appointment work?</h2>
      <Timeline
        steps={[
          {
            when: 'Step 1',
            title: 'Consultation',
            body: 'We talk through the look you want and how thick the line should be.',
          },
          {
            when: 'Step 2',
            title: 'Numbing',
            body: 'I apply a topical anesthetic. Most people feel pressure and some sensitivity rather than sharp pain.',
          },
          {
            when: 'Step 3',
            title: 'Pigment along the lash line',
            body: 'I work slowly and carefully along the lash line. This is the longest part of your 1.5 to 2 hours.',
          },
          {
            when: 'Step 4',
            title: 'Aftercare',
            body: 'You leave with your aftercare instructions, and we book your touch-up for within 2 months.',
          },
        ]}
      />

      <Callout label="Before you come in">
        <ul>
          <li>
            Avoid blood thinners for 2 weeks before, unless they’re prescribed
          </li>
          <li>No alcohol for 48 hours before your appointment</li>
          <li>Take out your contact lenses, and bring your glasses</li>
          <li>Let me know about any eye conditions or sensitivities</li>
        </ul>
      </Callout>

      <h2 id="healing">What does healing look like?</h2>
      <p>
        Some swelling right after the appointment is absolutely normal around
        the eyes. While it heals:
      </p>
      <ul>
        <li>Keep the area clean and dry for 7 days</li>
        <li>Avoid eye makeup for 2 weeks</li>
        <li>Skip swimming and saunas while it heals</li>
        <li>Come back for your touch-up within 2 months</li>
      </ul>
      <p>
        The touch-up fills any spots where pigment didn’t hold evenly, which is
        a normal part of any cosmetic tattoo. Don’t panic if the line looks a
        little patchy in the first few weeks.
      </p>

      <h2 id="how-long">How long does permanent eyeliner last?</h2>
      <p>
        Permanent eyeliner typically lasts <strong>2 to 3 years</strong>. Like
        all cosmetic tattoos, it fades gradually, and sun exposure and skincare
        affect how quickly. When it starts to soften, a colour refresh brings it
        back.
      </p>

      <h2 id="who-should-wait">Who should wait?</h2>
      <Callout label="When to wait" tone="dark">
        <p>
          Permanent eyeliner isn’t suitable during pregnancy or breastfeeding,
          with active skin conditions or uncontrolled autoimmune conditions,
          after recent chemotherapy, while taking blood thinners, or with a
          history of keloid scarring. Lupus or rheumatoid arthritis needs to be
          controlled and cleared with a doctor’s note first.
        </p>
      </Callout>
      <p>
        Because the eye area is delicate, the FDA advises stopping any eye
        product that causes irritation and seeing a doctor if it continues (
        <a
          href="https://www.fda.gov/cosmetics/cosmetic-products/eye-cosmetic-safety"
          {...ext}
        >
          FDA
        </a>
        ). The same goes after a cosmetic tattoo: if irritation doesn’t settle,
        get it checked.
      </p>

      <h2 id="choosing">How do I choose an artist?</h2>
      <p>
        Ask to see healed eyeliner work, not just fresh photos. Interior Health
        also advises confirming that equipment is sterilized, that single-use
        tools are opened in front of you, and that the studio has been inspected
        (
        <a
          href="https://infotel.ca/newsitem/caution-advised-when-getting-cosmetic-tattoos-interior-health/it36990"
          {...ext}
        >
          Interior Health, via iNFOnews
        </a>
        ). Any artist you trust should be happy to walk you through all of it.
      </p>

      <h2 id="book">Ready to book?</h2>
      <p>
        I offer upper lash line enhancement and lower eyeliner in my West
        Kelowna studio, for clients across Kelowna, Peachland and Lake Country.
        For options and pricing, see{' '}
        <Link href="/permanent-eyeliner">
          permanent eyeliner in West Kelowna
        </Link>
        .
      </p>
    </BlogPostLayout>
  )
}
