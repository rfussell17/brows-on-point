import type { BlogPostMeta } from './blog-types'

/**
 * Next's App Router only allows specific named exports from a page.tsx file
 * (default, metadata, generateStaticParams, etc.) — anything else fails
 * Next's own generated type validation at build time. So a post's metadata
 * can't live as a custom export inside its own page.tsx; it's registered
 * here instead, keyed by slug, and the post file imports its own entry back
 * out to build its `metadata` export and pass to <BlogPostLayout/>.
 *
 * Add a new post by adding its folder at src/app/blog/<slug>/page.tsx and
 * an entry here with the same slug.
 */
export const blogPosts: Record<string, BlogPostMeta> = {
  'lash-lift-aftercare-tips': {
    title: 'Lash Lift Aftercare: How to Make Yours Last Longer',
    description:
      'Lash lift aftercare from hour one: what to avoid for 48 hours, when you can wash and wear mascara, and the daily habits that help a lift and tint last.',
    date: '2026-09-05',
    updated: '2026-12-27',
    category: 'Lashes',
    ogImage:
      '/og/make-your-lash-lift-and-tint-last-longer-og_brows-on-point.jpg',
    keywords: [
      'lash lift aftercare',
      'lash lift and tint',
      'how long does a lash lift last',
    ],
  },
  'what-is-microblading': {
    title: 'What Is Microblading? A Complete Guide',
    description:
      'What microblading is, how an appointment works, what healing looks like, how long it lasts and what it costs. A plain-English guide before you book.',
    date: '2026-10-03',
    updated: '2026-12-27',
    category: 'Permanent Makeup',
    ogImage: '/og/what-is-microblading-og_brows-on-point.jpg',
    keywords: [
      'what is microblading',
      'microblading healing',
      'how long does microblading last',
      'does microblading hurt',
      'microblading cost',
    ],
  },
  'how-long-does-a-lash-lift-last': {
    title: 'How Long Does a Lash Lift Last?',
    description:
      'A lash lift lasts about 6 to 12 weeks. Here is why it grows out, what shortens or stretches that window, and how often you can safely book another lift.',
    date: '2026-12-19',
    updated: '2026-12-27',
    category: 'Lashes',
    ogImage: '/og/lash-lift-and-tint-og_brows-on-point.jpg',
    keywords: [
      'how long does a lash lift last',
      'lash lift and tint',
      'lash lift results',
    ],
  },
  'microblading-vs-powder-brows': {
    title: 'Microblading vs Powder Brows: Which to Choose',
    description:
      'Microblading draws hair-like strokes; powder brows build soft shading. Compare the look, skin types, healing, how long each lasts and what each one costs.',
    date: '2026-12-23',
    updated: '2026-12-27',
    category: 'Permanent Makeup',
    ogImage: '/og/powder-brows-og_brows-on-point.jpg',
    keywords: ['microblading vs powder brows', 'powder brows', 'microblading'],
  },
  'what-is-permanent-eyeliner': {
    title: 'Permanent Eyeliner: What to Know Before You Book',
    description:
      'What permanent eyeliner is, how the appointment works, how long it lasts, healing, touch-ups and who should wait. A plain guide before you book.',
    date: '2026-12-27',
    category: 'Permanent Makeup',
    ogImage: '/og/permanent-eyeliner-og_brows-on-point.jpg',
    keywords: [
      'permanent eyeliner',
      'lash line enhancement',
      'eyeliner tattoo',
    ],
  },
  'how-long-does-microblading-last': {
    title: 'How Long Does Microblading Last?',
    description:
      'Microblading usually lasts 1 to 2 years. Learn why the strokes fade, what speeds fading up, when to book a touch-up and how to keep brows crisp.',
    date: '2026-12-31',
    category: 'Permanent Makeup',
    ogImage: '/og/microblading-og_brows-on-point.jpg',
    keywords: [
      'how long does microblading last',
      'microblading fading',
      'microblading touch up',
    ],
  },
}
