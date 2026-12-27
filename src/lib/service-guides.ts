import { blogPosts } from '@/lib/blog-posts'

/**
 * The blog posts each service page links to, most useful first. Queued posts
 * can be listed early: a link only shows once its post is published.
 */
const SERVICE_GUIDES: Record<string, string[]> = {
  'lash-lift-and-tint': [
    'how-long-does-a-lash-lift-last',
    'lash-lift-aftercare-tips',
    'keratin-lash-lift',
    'lash-lift-vs-lash-extensions',
  ],
  microblading: [
    'what-is-microblading',
    'microblading-vs-powder-brows',
    'how-long-does-microblading-last',
    'does-microblading-hurt',
    'microblading-aftercare',
  ],
  'powder-brows': ['microblading-vs-powder-brows', 'powder-brows-healing'],
  'permanent-eyeliner': ['what-is-permanent-eyeliner'],
  'saline-tattoo-removal': ['saline-vs-laser-tattoo-removal'],
  'teeth-whitening': ['how-long-does-teeth-whitening-last'],
  'tooth-gems': ['are-tooth-gems-safe'],
}

export function guidesFor(serviceSlug: string) {
  return (SERVICE_GUIDES[serviceSlug] ?? [])
    .filter((slug) => blogPosts[slug])
    .map((slug) => ({ slug, title: blogPosts[slug].title }))
}
