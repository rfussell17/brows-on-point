// Written 2026-12-19, restyled 2026-12-20 in Jamie's first-person voice
// (docs/BLOG-VOICE.md). Facts from the Facts Master and the live service pages.
import { CompareTable, PhotoPair } from '@/components/blog/article'
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'are-tooth-gems-safe'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function AreToothGemsSafePage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'Professionally applied tooth gems are bonded to the tooth surface with a dental adhesive, with no drilling. The main risks are plaque collecting around the gem and enamel damage from DIY glues or careless removal. Start with a healthy tooth, brush well around the gem, and have a dentist remove it.',
        points: [
          'Bonded to the surface, no drilling',
          'Skip DIY kits and household glues',
          'Brush gently around the gem to avoid plaque',
          'Have a dentist remove it for good',
        ],
      }}
      relatedPosts={[
        { title: 'Swarovski Tooth Gems', href: '/tooth-gems' },
        {
          title: 'How Long Does Teeth Whitening Last?',
          href: '/blog/how-long-does-teeth-whitening-last',
        },
      ]}
    >
      <p>
        Tooth gems are such a fun, easy way to add a little sparkle to your
        smile, and “are they safe for my teeth?” is a fair question to ask
        before you book. Here’s the honest answer: no gem is risk-free. A
        Cleveland Clinic dentist says the risk of harm is low when a
        professional applies it, but that it can still damage your teeth (
        <a
          href="https://health.clevelandclinic.org/are-tooth-gems-safe"
          {...ext}
        >
          Cleveland Clinic
        </a>
        ). Here’s what those risks are, and what you can do about them.
      </p>

      <h2 id="what-are-they">What is a tooth gem?</h2>
      <p>
        A tooth gem is a small crystal bonded onto the front surface of a tooth.
        I use genuine Swarovski crystal, applied with a dental-grade adhesive
        and set with a curing light. There’s no drilling. Choose a classic round
        crystal in lots of colours and sizes, iridescent or opal, placed
        wherever you’d like a bit of sparkle.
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
        They can. Cleveland Clinic notes that, generally, the tooth doesn’t have
        to be changed to prepare it for a gem, but it also lists enamel damage,
        chipping and discolouration among the possible risks (
        <a
          href="https://health.clevelandclinic.org/are-tooth-gems-safe"
          {...ext}
        >
          Cleveland Clinic
        </a>
        ). Never pry a gem off yourself. Some dentists don’t recommend tooth
        gems at all, so if you’re unsure, ask yours first.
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

      <h2 id="plaque">Can tooth gems cause cavities?</h2>
      <p>
        A gem creates a little edge where food and plaque can collect. Both
        Cleveland Clinic and University of Utah Health warn that this can lead
        to decay (
        <a
          href="https://healthcare.utah.edu/healthfeed/2023/05/tooth-gems-are-they-safe-your-teeth"
          {...ext}
        >
          University of Utah Health
        </a>
        ). To help prevent that, brush gently around the gem with a
        soft-bristled toothbrush, keep flossing the teeth next to it, and keep
        up with your regular dental checkups.
      </p>

      <h3>Check with your dentist first if</h3>
      <p>
        A gem belongs on a healthy tooth. If you have a cavity, a cracked tooth
        or recent dental work on the tooth you’re thinking about, talk to your
        dentist before booking, and let me know about any recent dental work at
        your appointment.
      </p>

      <h2 id="aftercare">How do I look after a tooth gem?</h2>
      <ul>
        <li>
          <strong>First hour: Let it cure.</strong> No eating or drinking for at
          least 60 minutes, and no touching it with your fingers or tongue.
        </li>
        <li>
          <strong>First 24 hours: Go easy.</strong>{' '}
          <ul>
            <li>Soft foods only, like yogurt, smoothies and soups</li>
            <li>Skip brushing that tooth and rinse gently instead</li>
            <li>Avoid acidic and fizzy drinks</li>
          </ul>
        </li>
        <li>
          <strong>First 48 hours: No electric brush on the gem.</strong> Keep
          electric toothbrush heads off the gem itself.
        </li>
        <li>
          <strong>Ongoing: Brush around it gently.</strong> Use a soft-bristled
          brush around the edges and keep flossing the teeth beside it.
        </li>
      </ul>
      <p>
        If a gem comes loose, don’t try to reattach it yourself. Book in and I
        can replace it.
      </p>

      <h2 id="how-long">How long do tooth gems last?</h2>
      <p>
        In my studio, gems typically last 6 to 24 months with proper care. It’s
        hard to predict exactly, because your oral hygiene and your mouth’s own
        chemistry both play a part.
      </p>

      <h2 id="removal">How are tooth gems removed?</h2>
      <p>
        Gems can come off on their own over time. If you want one removed for
        good, have a dentist take it off, so the leftover adhesive is polished
        away properly. Cleveland Clinic describes the same approach: special
        tools to take off the gem, then polishing (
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
        A single gem is $40. My studio is in West Kelowna, just across the
        bridge from Kelowna, and I see clients from Peachland and Lake Country
        too. For colours, sizes and pricing for more than one, see{' '}
        <Link href="/tooth-gems">Swarovski tooth gems in Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
