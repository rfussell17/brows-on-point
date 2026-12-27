import type { ServiceData } from '@/components/services/service-data'
import {
  AREA_SERVED_SCHEMA,
  SERVICE_TOPICS,
  WEBSITE_ID,
  wikidataUrl,
} from '@/lib/business'
import { buildOffers } from '@/lib/schema'
import { BUSINESS_ID, SITE_URL } from '@/lib/site'

export function ServiceJsonLd({ data }: { data: ServiceData }) {
  const offers = buildOffers(data)

  const url = `${SITE_URL}/${data.slug}`
  const topics = SERVICE_TOPICS[data.slug] ?? []

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: data.h1 ?? data.title,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': `${url}#service` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: data.title,
        description: data.description,
        url,
        provider: { '@id': BUSINESS_ID },
        areaServed: AREA_SERVED_SCHEMA,
        ...(topics.length > 0 && {
          serviceType: topics[0].name,
          sameAs: topics.map((t) => wikidataUrl(t.wikidata)),
        }),
        ...(offers && { offers }),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  )
}
