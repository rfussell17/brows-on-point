// Written 2026-12-19, restyled 2026-12-20 in Jamie's first-person voice
// (docs/BLOG-VOICE.md). Facts from the Facts Master and the live service pages.
import {
  Callout,
  CompareTable,
  PhotoPair,
  PullQuote,
  StatRow,
  Timeline,
} from '@/components/blog/article'
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'are-tooth-gems-safe'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const faqs = [
  {
    question: 'Do tooth gems damage your teeth?',
    answer:
      'A professionally applied tooth gem is bonded to the surface without drilling. Risks come mainly from plaque collecting around the gem and from DIY glues or improper removal, so good hygiene and dentist removal matter.',
  },
  {
    question: 'How long do tooth gems last?',
    answer:
      'At Brows on Point, tooth gems typically last 6 to 24 months with proper care. How long a gem stays on varies from person to person.',
  },
  {
    question: 'How are tooth gems removed?',
    answer:
      'If you want a gem removed for good, have a dentist take it off so the remaining adhesive is polished away without damaging your enamel.',
  },
  {
    question: 'Can I eat after getting a tooth gem?',
    answer:
      'Don’t eat or drink for at least 60 minutes so the adhesive cures, then stick to soft foods for the first 24 hours.',
  },
]

export default function AreToothGemsSafePage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'Professionally applied tooth gems are bonded to the tooth surface with a dental adhesive, with no drilling. The main risks are plaque collecting around the gem and enamel damage from DIY glues or careless removal. Healthy teeth, good brushing and dentist removal keep the risk low.',
        points: [
          'Bonded to the surface, no drilling',
          'Skip DIY kits and household glues',
          'Brush gently around the gem to avoid plaque',
          'Have a dentist remove it for good',
        ],
      }}
      faqs={faqs}
      relatedPosts={[{ title: 'Swarovski Tooth Gems', href: '/tooth-gems' }]}
    >
      <p>
        Tooth gems are such a fun, easy way to add a little sparkle to your
        smile, and “are they safe for my teeth?” is a fair question to ask
        before you book. Here’s the honest answer: a professionally applied gem
        on a healthy tooth is low risk. Most problems come from DIY kits, poor
        hygiene around the gem, or prying it off at home. Here’s what dental
        sources say, and how I keep the risk low in my studio.
      </p>

      <StatRow
        label="Tooth gems at a glance"
        stats={[
          { value: '15–20', label: 'Minutes in my chair' },
          { value: '0', label: 'Drilling' },
          { value: '6–24 mos', label: 'Typically lasts' },
          { value: '$40', label: 'Your first gem' },
        ]}
      />

      <h2 id="what-are-they">What is a tooth gem?</h2>
      <p>
        A tooth gem is a small crystal bonded onto the front surface of a tooth.
        I use genuine Swarovski crystal, applied with a dental-grade adhesive
        and set with a curing light. There’s no drilling, and the tooth isn’t
        reshaped. Choose a classic round crystal in lots of colours and sizes,
        iridescent or opal, placed wherever you’d like a bit of sparkle.
      </p>

      <PhotoPair
        photos={[
          {
            src: '/services/smile/smile-tooth-gem-closeup-01.jpg',
            caption: 'A single Swarovski crystal, bonded with no drilling.',
          },
          {
            src: '/services/smile/smile-tooth-gem-closeup-05.jpg',
            caption: 'Gems can go wherever you’d like a little sparkle.',
          },
        ]}
      />

      <h2 id="enamel">Do tooth gems damage enamel?</h2>
      <p>
        Applying a gem doesn’t involve drilling or changing the tooth. Cleveland
        Clinic notes that, generally, the tooth doesn’t have to be altered to
        prepare it for a gem, but it also lists enamel damage, chipping and
        discolouration among the possible risks (
        <a
          href="https://health.clevelandclinic.org/are-tooth-gems-safe"
          {...ext}
        >
          Cleveland Clinic
        </a>
        ). Most of that risk comes from the wrong materials, poor technique, or
        prying a gem off yourself.
      </p>

      <h2 id="diy">Are DIY tooth gem kits safe?</h2>
      <p>
        This is where most problems start. University of Utah Health warns that
        materials used in DIY kits, such as super glue or nail glue, should be
        avoided entirely (
        <a
          href="https://healthcare.utah.edu/healthfeed/2023/05/tooth-gems-are-they-safe-your-teeth"
          {...ext}
        >
          University of Utah Health
        </a>
        ). Household glues aren’t made for teeth and can be hard to remove
        cleanly.
      </p>

      <CompareTable
        caption="Professional tooth gems compared with DIY kits"
        columns={['', 'Professional gem', 'DIY kit']}
        rows={[
          [
            'Adhesive',
            'Dental-grade, set with a curing light',
            'Often super glue or nail glue',
          ],
          ['Crystal', 'Genuine Swarovski', 'Varies'],
          ['Tooth prep', 'Cleaned, no drilling', 'Up to you'],
          [
            'Removal',
            'A dentist polishes the adhesive away',
            'Often pried off, risking enamel',
          ],
        ]}
      />

      <PullQuote>
        The gem is rarely the problem. The glue and the removal are.
      </PullQuote>

      <h2 id="plaque">Can tooth gems cause cavities?</h2>
      <p>
        A gem creates a little edge where food and plaque can collect. Both
        Cleveland Clinic and University of Utah Health flag this as the main
        ongoing risk (
        <a
          href="https://healthcare.utah.edu/healthfeed/2023/05/tooth-gems-are-they-safe-your-teeth"
          {...ext}
        >
          University of Utah Health
        </a>
        ). The fix is simple: brush gently around the gem with a soft-bristled
        toothbrush, keep flossing the teeth next to it, and keep up with your
        regular dental checkups.
      </p>

      <Callout label="Check with your dentist first if" tone="dark">
        <p>
          A gem belongs on a healthy tooth. If you have a cavity, a cracked
          tooth or recent dental work on the tooth you’re thinking about, talk
          to your dentist before booking, and let me know about any recent
          dental work at your appointment.
        </p>
      </Callout>

      <h2 id="aftercare">How do I look after a tooth gem?</h2>
      <Timeline
        steps={[
          {
            when: 'First hour',
            title: 'Let it cure',
            body: 'No eating or drinking for at least 60 minutes, and no touching it with your fingers or tongue.',
          },
          {
            when: 'First 24 hours',
            title: 'Go easy',
            body: (
              <ul>
                <li>Soft foods only, like yogurt, smoothies and soups</li>
                <li>Skip brushing that tooth and rinse gently instead</li>
                <li>Avoid acidic and fizzy drinks</li>
              </ul>
            ),
          },
          {
            when: 'First 48 hours',
            title: 'No electric brush on the gem',
            body: 'Keep electric toothbrush heads off the gem itself.',
          },
          {
            when: 'Ongoing',
            title: 'Brush around it gently',
            body: 'Use a soft-bristled brush around the edges and keep flossing the teeth beside it.',
          },
        ]}
      />
      <p>
        If a gem comes loose, don’t try to reattach it yourself. Book in and I
        can replace it.
      </p>

      <h2 id="removal">How are tooth gems removed?</h2>
      <p>
        Gems can come off on their own over time. If you want one removed for
        good, have a dentist take it off, so the remaining adhesive is polished
        away without harming your enamel. Cleveland Clinic describes the same
        approach: special tools to remove the gem and adhesive, then polishing (
        <a
          href="https://health.clevelandclinic.org/are-tooth-gems-safe"
          {...ext}
        >
          Cleveland Clinic
        </a>
        ).
      </p>

      <h2 id="book">Thinking about a gem?</h2>
      <p>
        I apply Swarovski tooth gems in my West Kelowna studio, for clients
        across Kelowna, Peachland and Lake Country. For shapes, colours and
        pricing, see{' '}
        <Link href="/tooth-gems">Swarovski tooth gems in West Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
