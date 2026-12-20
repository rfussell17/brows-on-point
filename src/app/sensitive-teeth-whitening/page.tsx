import { sensitiveTeethWhiteningServiceData } from '@/components/services/service-data'
import ServicePage from '@/components/services/service-page'
import { ogMeta } from '@/lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '24K Gold Teeth Whitening in West Kelowna',
  description:
    '24k gold teeth whitening at Brows on Point in West Kelowna: an in-studio cosmetic whitening session, serving Kelowna and the Westside. Book online.',
  alternates: { canonical: '/sensitive-teeth-whitening' },
  openGraph: ogMeta(
    '/og/sensitive-teeth-whitening-og_brows-on-point.jpg',
    '24K Gold Whitening for Sensitive Teeth',
    '/sensitive-teeth-whitening',
  ),
}

export default function SensitiveTeethWhiteningPage() {
  return <ServicePage data={sensitiveTeethWhiteningServiceData} />
}
