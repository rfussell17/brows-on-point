import {
  ALL_SERVICES,
  type ServiceData,
} from '@/components/services/service-data'
import { getPosts } from '@/lib/blog'
import { BUSINESS } from '@/lib/business'
import { ACUITY_URL, SITE_URL } from '@/lib/site'
import {
  COLOUR_BOOST_NOTES,
  FIRST_TOUCH_UP_NOTE,
  TOUCH_UP_NOTE,
  TOUCH_UPS_PATH,
  touchUpGroups,
} from '@/lib/touch-ups'

/** Only plain-string values go into llms.txt; JSX fields are page-only. */
const text = (v: unknown) => (typeof v === 'string' ? v : undefined)

function serviceLine(s: ServiceData) {
  const options = (s.serviceOptions ?? [])
    .filter((o) => text(o.price))
    .map((o) => `${o.name} ${o.price}`)
  const price = options.length > 1 ? options.join(', ') : text(s.price)
  return `- [${s.title}](${SITE_URL}/${s.slug}): ${s.description}${price ? ` Price: ${price}.` : ''}`
}

function touchUps() {
  return [
    '## Permanent makeup touch-ups',
    '',
    `${TOUCH_UP_NOTE} Full list: ${SITE_URL}${TOUCH_UPS_PATH}`,
    '',
    FIRST_TOUCH_UP_NOTE,
    '',
    ...COLOUR_BOOST_NOTES,
    '',
    ...touchUpGroups.flatMap((g) =>
      g.items.map(
        (i) => `- ${i.name}${i.detail ? ` (${i.detail})` : ''}: ${i.price}`,
      ),
    ),
    '',
  ]
}

function header() {
  return [
    `# ${BUSINESS.name}`,
    '',
    `> ${BUSINESS.entitySentence}`,
    '',
    `- Address: ${BUSINESS.address.street}, ${BUSINESS.address.locality}, ${BUSINESS.address.region} (home studio)`,
    `- Serving: ${BUSINESS.areaServed.map((a) => a.name).join(', ')}`,
    `- Phone: ${BUSINESS.phone}`,
    `- Email: ${BUSINESS.email}`,
    `- Book online: ${ACUITY_URL}`,
    `- Hours: ${BUSINESS.hours}`,
    `- Google Business Profile: ${BUSINESS.profiles.google}`,
    `- Instagram: ${BUSINESS.profiles.instagram}`,
    `- Facebook: ${BUSINESS.profiles.facebook}`,
    `- Google rating: ${BUSINESS.rating.value} from ${BUSINESS.rating.count} reviews`,
    `- In business since ${BUSINESS.foundingYear}. Owner and artist: ${BUSINESS.owner}.`,
    `- Not offered: ${BUSINESS.notOffered.join(', ')}.`,
    '',
  ]
}

export function llmsTxt() {
  const posts = getPosts()
  return [
    ...header(),
    '## Services',
    '',
    ...ALL_SERVICES.map(serviceLine),
    '',
    ...touchUps(),
    '## Guides',
    '',
    ...posts.map(
      (p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`,
    ),
    '',
    '## Optional',
    '',
    `- [About ${BUSINESS.owner}](${SITE_URL}/about)`,
    `- [Contact](${SITE_URL}/contact)`,
    `- [Training courses](${SITE_URL}/training)`,
    `- [Full detail for AI tools](${SITE_URL}/llms-full.txt)`,
    '',
  ].join('\n')
}

export function llmsFullTxt() {
  const blocks = ALL_SERVICES.map((s) => {
    const lines = [
      `## ${s.h1 ?? s.title}`,
      '',
      `URL: ${SITE_URL}/${s.slug}`,
      '',
      s.description,
      '',
    ]
    const facts = [
      ['Price', text(s.price)],
      ['Duration', text(s.duration)],
      ['Results last', text(s.results)],
    ].filter(([, v]) => v)
    facts.forEach(([k, v]) => lines.push(`- ${k}: ${v}`))
    s.serviceOptions?.forEach((o) => {
      const p = text(o.price)
      lines.push(`- Option: ${o.name}${p ? ` (${p})` : ''}`)
    })
    lines.push('')
    return lines.join('\n')
  })
  return [...header(), ...blocks, ...touchUps()].join('\n')
}
