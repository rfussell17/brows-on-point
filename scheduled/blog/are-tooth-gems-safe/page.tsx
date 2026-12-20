// Written 2026-12-19 from the Facts Master and service pages. Health and aftercare
// wording follows the live service pages; Jamie can review before the publish date.
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'are-tooth-gems-safe'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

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
        Tooth gems are a small, removable way to add some sparkle to your smile.
        If you’re wondering whether they’re safe for your teeth, here’s what
        dental sources say, and what makes the difference between a low-risk gem
        and a problem.
      </p>

      <h2 id="what-are-they">What is a tooth gem?</h2>
      <p>
        A tooth gem is a small crystal bonded onto the front surface of a tooth.
        At Brows on Point, gems are genuine Swarovski crystal, applied with a
        dental-grade adhesive and set with a curing light. There’s no drilling,
        and the tooth isn’t reshaped.
      </p>

      <h2 id="enamel">Do tooth gems damage enamel?</h2>
      <p>
        Applying a gem doesn’t involve drilling or changing the tooth. Cleveland
        Clinic notes that, generally, the tooth doesn’t have to be altered to
        prepare it for a gem, but also lists enamel damage, chipping and
        discolouration among the possible risks (
        <a
          href="https://health.clevelandclinic.org/are-tooth-gems-safe"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cleveland Clinic
        </a>
        ). Most of that risk comes from the wrong materials, poor technique, or
        prying a gem off at home.
      </p>

      <h2 id="diy">Are DIY tooth gem kits safe?</h2>
      <p>
        This is where most problems start. University of Utah Health warns that
        materials used in DIY kits, such as super glue or nail glue, should be
        avoided entirely (
        <a
          href="https://healthcare.utah.edu/healthfeed/2023/05/tooth-gems-are-they-safe-your-teeth"
          target="_blank"
          rel="noopener noreferrer"
        >
          University of Utah Health
        </a>
        ). Household glues aren’t made for teeth and can be hard to remove
        cleanly.
      </p>

      <h2 id="plaque">Can tooth gems cause cavities?</h2>
      <p>
        A gem creates an edge where food and plaque can collect. Both Cleveland
        Clinic and University of Utah Health flag this as the main ongoing risk
        (
        <a
          href="https://healthcare.utah.edu/healthfeed/2023/05/tooth-gems-are-they-safe-your-teeth"
          target="_blank"
          rel="noopener noreferrer"
        >
          University of Utah Health
        </a>
        ). The fix is simple: brush gently around the gem with a soft-bristled
        toothbrush, keep flossing the teeth next to it, and keep up with your
        regular dental checkups.
      </p>

      <h2 id="who-should-wait">Who should check with a dentist first?</h2>
      <p>
        A gem belongs on a healthy tooth. If you have a cavity, a cracked tooth
        or recent dental work on the tooth you’re thinking about, talk to your
        dentist before booking, and mention any recent dental work at your
        appointment.
      </p>

      <h2 id="aftercare">How do I look after a tooth gem?</h2>
      <ul>
        <li>
          Don’t eat or drink for at least 60 minutes so the adhesive cures
        </li>
        <li>Stick to soft foods for the first 24 hours</li>
        <li>
          Skip brushing the treated tooth for 24 hours and rinse gently instead
        </li>
        <li>Avoid acidic and fizzy drinks while the bond settles</li>
        <li>
          Keep electric toothbrush heads off the gem for the first 48 hours
        </li>
        <li>Don’t try to reattach a loose gem yourself</li>
      </ul>

      <h2 id="removal">How are tooth gems removed?</h2>
      <p>
        Gems can come off on their own over time. If you want one removed for
        good, have a dentist take it off, so the remaining adhesive is polished
        away without harming your enamel. Cleveland Clinic describes the same
        approach: special tools to remove the gem and adhesive, then polishing (
        <a
          href="https://health.clevelandclinic.org/are-tooth-gems-safe"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cleveland Clinic
        </a>
        ).
      </p>

      <h2 id="book">Thinking about a gem?</h2>
      <p>
        Brows on Point applies Swarovski tooth gems in West Kelowna, for clients
        across Kelowna, Peachland and Lake Country. For shapes, colours and
        pricing, see
        <Link href="/tooth-gems">Swarovski tooth gems in West Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
