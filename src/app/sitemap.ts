import { getPosts } from '@/lib/blog'
import { serviceLinks } from '@/lib/service-links'
import { SITE_URL } from '@/lib/site'
import type { MetadataRoute } from 'next'
import { execFileSync } from 'node:child_process'

const SERVICE_DATA = 'src/components/services/service-data.tsx'

/**
 * Real lastmod: the latest git commit touching the files that make up a
 * page. A build time stamp on every URL tells search engines nothing, so if
 * git history isn't available we leave lastmod out instead of faking it.
 */
function lastCommitDate(files: string[]): Date | undefined {
  try {
    const out = execFileSync(
      'git',
      ['log', '-1', '--format=%cI', '--', ...files],
      {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      },
    ).trim()
    return out ? new Date(out) : undefined
  } catch {
    return undefined
  }
}

function pageFile(route: string) {
  return route === '/' ? 'src/app/page.tsx' : `src/app${route}/page.tsx`
}

const routes = [
  '/',
  '/about',
  '/testimonials',
  '/services',
  '/gallery',
  '/contact',
  '/training',
  '/blog',
]
const serviceRoutes = serviceLinks.map((service) => service.href)

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts()

  const pages = routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: lastCommitDate([pageFile(route)]),
  }))
  const services = serviceRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: lastCommitDate([pageFile(route), SERVICE_DATA]),
  }))
  const blog = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.updated ?? post.date}T00:00:00`),
  }))

  return [...pages, ...services, ...blog]
}
