// Written 2026-12-19, restyled 2026-12-20 in Jamie's first-person voice
// (docs/BLOG-VOICE.md). Facts from the Facts Master and the live service pages.
import { CompareTable, PhotoPair } from '@/components/blog/article'
import { BlogPostLayout } from '@/components/blog/blog-post-layout'
import { PostLink } from '@/components/blog/post-link'
import { Link } from '@/components/link'
import { createPostMetadata } from '@/lib/blog-metadata'
import { blogPosts } from '@/lib/blog-posts'

const slug = 'how-long-does-microblading-last'
const postMeta = blogPosts[slug]

export const metadata = createPostMetadata(slug, postMeta)

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function HowLongDoesMicrobladingLastPage() {
  return (
    <BlogPostLayout
      slug={slug}
      postMeta={postMeta}
      tldr={{
        summary:
          'Microblading typically lasts 1 to 2 years. The pigment sits in the upper layers of the skin, so it fades gradually as your skin renews itself. Oily skin, sun exposure and some skincare ingredients speed that up, and a touch-up within 2 months helps the first result settle evenly.',
        points: [
          'Typical result: 1 to 2 years',
          'Touch-up within 2 months of the first session',
          'Oily skin and sun speed up fading',
          'Colour refreshes keep strokes crisp',
        ],
      }}
      relatedPosts={[
        { title: 'Microblading', href: '/microblading' },
        {
          title: 'What Is Microblading? A Complete Guide',
          href: '/blog/what-is-microblading',
        },
        {
          title: 'Microblading vs Powder Brows',
          href: '/blog/microblading-vs-powder-brows',
        },
        {
          title: 'Microblading Aftercare, Day by Day',
          href: '/blog/microblading-aftercare',
        },
      ]}
    >
      <p>
        Here’s the honest answer: microblading typically lasts{' '}
        <strong>1 to 2 years</strong> before it needs a colour refresh. It’s
        semi-permanent by design, and that’s part of the appeal. Your brows can
        change with your face and your taste over time.
      </p>

      <h2 id="how-long">Why do some brows last longer than others?</h2>
      <p>
        Where you land depends on your skin, your habits, your aftercare and the
        pigment. A 2025 review in <em>Skin Appendage Disorders</em> describes
        microblading as lasting up to about 3 years, depending on the pigment
        used (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          {...ext}
        >
          Shishak and Kuthial, 2025
        </a>
        ). I’d rather you plan on 1 to 2 years and be pleasantly surprised.
      </p>
      <p>
        If the longest wear matters most to you, powder brows typically last 2
        to 3 years. I compare the two in{' '}
        <PostLink slug="microblading-vs-powder-brows">
          microblading vs powder brows
        </PostLink>
        .
      </p>

      <PhotoPair
        photos={[
          {
            src: '/services/permanent-makeup/permanent-makeup-microblading-closeup-01.jpg',
            caption: 'Fresh hair strokes, right after the appointment.',
          },
          {
            src: '/services/permanent-makeup/permanent-makeup-microblading-healed-01.jpg',
            caption: 'Healed microblading: softer, more natural strokes.',
          },
        ]}
      />

      <h2 id="why-it-fades">Why does microblading fade?</h2>
      <p>
        Microblading places pigment in the upper layers of the skin rather than
        deep like a traditional tattoo. As your skin renews itself, the pigment
        slowly breaks up and lightens. That’s why it fades gradually instead of
        staying forever, and why the strokes soften over time.
      </p>

      <h2 id="first-weeks">
        Why does it look lighter after the first week or two?
      </h2>
      <p>
        Don’t panic, this is part of the process. Pigment retention is
        incomplete after a first microblading session, and a fair amount of
        fading around days 7 to 10 is normal, which is why a follow-up session
        is usually needed (
        <a
          href="https://karger.com/sad/article-split/11/4/355/919746/Eyebrow-Microblading-Science-Art-and-Complications"
          {...ext}
        >
          Shishak and Kuthial, 2025
        </a>
        ). In my studio, that touch-up is $100 and happens within 2 months of
        your first appointment.
      </p>

      <ul>
        <li>
          <strong>Day 0: Fresh brows.</strong> Strokes look crisp and a little
          darker than your final result.
        </li>
        <li>
          <strong>Days 3 to 10: Light flaking and fading.</strong> The brows can
          look patchy or lighter as the skin heals. This is absolutely normal.
        </li>
        <li>
          <strong>Within 2 months: Your touch-up.</strong> We fill any strokes
          that didn’t hold evenly and fine-tune the shape.
        </li>
      </ul>

      <h2 id="what-affects-it">What makes microblading fade faster?</h2>
      <CompareTable
        caption="What speeds up microblading fading"
        columns={['Factor', 'Why it matters', 'What I suggest']}
        rows={[
          [
            'Oily skin',
            'Very oily skin can blur strokes and fade them faster',
            <>
              Consider{' '}
              <Link href="/blog/microblading-vs-powder-brows">
                powder brows instead
              </Link>
            </>,
          ],
          [
            'Sun and tanning',
            'UV exposure lightens pigment',
            'A hat and sunscreen on healed brows',
          ],
          [
            'Skincare',
            'Retinol, exfoliating acids and peels speed up skin turnover',
            'Keep them away from your brows',
          ],
          [
            'Aftercare',
            'Water, sweat or picking while healing can pull pigment out early',
            'Follow the healing rules below',
          ],
        ]}
      />

      <h3>My rules for the healing weeks</h3>
      <ul>
        <li>Keep the area clean and dry for 7 days after your appointment</li>
        <li>
          Use the aftercare product as directed, and avoid brow makeup for 2
          weeks
        </li>
        <li>Skip swimming, saunas and heavy sweating while it heals</li>
        <li>Keep direct sun off your brows while they heal</li>
      </ul>
      <p>
        For the full routine, see my{' '}
        <PostLink slug="microblading-aftercare">
          day-by-day microblading aftercare guide
        </PostLink>
        .
      </p>

      <h2 id="refresh">When should I book a colour refresh?</h2>
      <p>
        Once your brows look noticeably softer, a colour refresh brings the
        strokes back. Take it from me: booking before they fade completely is
        simpler than starting over.
      </p>

      <h2 id="book">Thinking about microblading?</h2>
      <p>
        My studio is in West Kelowna, just across the bridge from Kelowna, and I
        see clients from Peachland and Lake Country too. For pricing, the
        touch-up and how appointments work, see{' '}
        <Link href="/microblading">microblading in Kelowna</Link>.
      </p>
    </BlogPostLayout>
  )
}
