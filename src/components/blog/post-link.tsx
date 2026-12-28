import { Link } from '@/components/link'
import { blogPosts } from '@/lib/blog-posts'
import type { ReactNode } from 'react'

/**
 * Link to another post, by slug. Until that post is published it renders as
 * plain text, so posts can point at queued ones without a broken link and the
 * link switches on by itself on publish day.
 */
export function PostLink({
  slug,
  children,
}: {
  slug: string
  children: ReactNode
}) {
  if (!blogPosts[slug]) return <>{children}</>
  return <Link href={`/blog/${slug}`}>{children}</Link>
}
