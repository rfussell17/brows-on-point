// app/layout.tsx

import { GoogleAnalytics } from '@/components/analytics'
import { LocalBusinessJsonLd } from '@/components/json-ld/local-business'
import { Navbar } from '@/components/navbar'
import { ogMeta, SITE_URL } from '@/lib/site'

import '@/styles/tailwind.css'
import type { Metadata } from 'next'
import { Hurricane, Playfair_Display, Roboto } from 'next/font/google'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | Brows on Point',
    default: 'Brows on Point | Lash Lifts, Brows & Permanent Makeup in Kelowna',
  },
  description:
    'Brows on Point is a West Kelowna studio serving Kelowna for lash lifts, brow tinting, microblading, powder brows, permanent eyeliner and teeth whitening.',
  openGraph: {
    ...ogMeta('/og/brows-on-point-og.jpg', 'Brows on Point'),
    title: 'Brows on Point | Lash Lifts, Brows & Permanent Makeup in Kelowna',
    description:
      'Brows on Point is a West Kelowna studio serving Kelowna for lash lifts, brow tinting, microblading, powder brows, permanent eyeliner and teeth whitening.',
  },
  twitter: {
    card: 'summary_large_image',
  },
}

const hurricane = Hurricane({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
  variable: '--font-hurricane',
})

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'], // or any weights you need
  display: 'swap',
  variable: '--font-roboto',
})
// Readable serif for blog post titles and subheadings only; the script font
// stays everywhere else on the site.
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-blog-heading',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${hurricane.variable} ${roboto.variable} ${playfair.variable}`}
    >
      <head>
        <LocalBusinessJsonLd />
        <GoogleAnalytics />
      </head>
      <body className="text-gray-600 antialiased">
        <Navbar />
        <div className="min-h-dvh">
          <main>{children}</main>
        </div>
      </body>
    </html>
  )
}
