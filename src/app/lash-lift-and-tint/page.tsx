import { lashServiceData } from '@/components/services/service-data'
import ServicePage from '@/components/services/service-page'
import { ogMeta } from '@/lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lash Lift and Tint in West Kelowna & Kelowna',
  description:
    'Keratin, BOMB or Korean lash lift and tint in Kelowna from $75 at Brows on Point in West Kelowna. Lifted, darker lashes, no extensions. Book online today.',
  alternates: { canonical: '/lash-lift-and-tint' },
  openGraph: ogMeta(
    '/og/lash-lift-and-tint-og_brows-on-point.jpg',
    'Lash Lift and Tint',
    '/lash-lift-and-tint',
  ),
}

export default function LashLiftAndTintPage() {
  return <ServicePage data={lashServiceData} />
}
