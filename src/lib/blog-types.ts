export interface BlogPostMeta {
  title: string
  description: string
  /** ISO date string, e.g. '2026-03-05'. */
  date: string
  /** ISO date of the last real content change. Leave out until the post changes after publishing. */
  updated?: string
  category: string
  keywords?: string[]
  /** Public path to this post's 1200x630 OG/social share image, in /public/og/. Falls back to the site default when omitted. */
  ogImage?: string
}

export interface BlogPost extends BlogPostMeta {
  slug: string
  /** The post's `ogImage`, reused as the card thumbnail, or null if none is set yet. */
  imageUrl: string | null
  readTime: string
}

export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
