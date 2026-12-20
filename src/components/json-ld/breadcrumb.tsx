import { SITE_URL } from '@/lib/site'

export function BreadcrumbJsonLd({
  items,
}: {
  items: Array<{ name: string; path: string }>
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    // Stable id so the page's WebPage node can point at it.
    '@id': `${SITE_URL}${items[items.length - 1]?.path ?? '/'}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
