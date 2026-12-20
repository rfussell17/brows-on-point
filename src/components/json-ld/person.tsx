import { PERSON_ID } from '@/lib/business'
import { BUSINESS_ID } from '@/lib/site'

export function PersonJsonLd({ credentials }: { credentials: string[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Jamie Fussell',
    jobTitle: 'Owner, Lash & Brow Artist',
    worksFor: { '@id': BUSINESS_ID },
    hasCredential: credentials.map((name) => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: name,
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
