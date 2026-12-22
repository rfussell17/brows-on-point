import { salineRemovalServiceData } from '@/components/services/service-data'
import ServicePage from '@/components/services/service-page'
import { ogMeta } from '@/lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Saline PMU Removal in West Kelowna & Kelowna',
  description:
    'Saline tattoo and eyebrow PMU removal in Kelowna at Brows on Point, a gentle alternative to laser removal. Sessions from $150. Book your consult today.',
  alternates: { canonical: '/saline-tattoo-removal' },
  openGraph: ogMeta(
    '/og/saline-tattoo-and-pmu-removal-og_brows-on-point.jpg',
    'Saline Tattoo & PMU Removal',
    '/saline-tattoo-removal',
  ),
}

export default function SalineTattooRemovalPage() {
  return <ServicePage data={salineRemovalServiceData} />
}
