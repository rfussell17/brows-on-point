import { lashAndBrowTintingServiceData } from '@/components/services/service-data'
import ServicePage from '@/components/services/service-page'
import { ogMeta } from '@/lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lash & Brow Tinting in West Kelowna & Kelowna',
  description:
    'Lash tinting in Kelowna from $25 at Brows on Point in West Kelowna. Darker lashes without daily mascara fuss. Book your tint online today.',
  alternates: { canonical: '/lash-tinting' },
  openGraph: ogMeta(
    '/og/lash-and-brow-tinting-og_brows-on-point.jpg',
    'Lash & Brow Tinting',
    '/lash-tinting',
  ),
}

export default function LashAndBrowTintingPage() {
  return <ServicePage data={lashAndBrowTintingServiceData} />
}
