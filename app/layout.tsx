import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'

import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

import { BUILDER, SITE_NAME, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Novella Mississauga | Preconstruction Detached Homes in Meadowvale',
  description:
    'Register for VIP access to Novella — new preconstruction detached homes on 38\', 41\' and 50\' lots in Meadowvale, Mississauga. Extended deposits, from $1,399,990 (est.), occupancy 2027. Independent info site — not the builder.',
  keywords: [
    'Novella Mississauga',
    'Novella Meadowvale',
    'Novella Greenpark Group',
    'preconstruction homes Mississauga',
    'new detached homes Meadowvale',
    '38 foot lots Mississauga',
    '41 foot lots Mississauga',
    '50 foot detached homes Mississauga',
    'Lisgar Drive new homes',
    'Doug Leavens Boulevard development',
    'Greenpark Group Novella',
    'Meadowvale preconstruction',
    'single detached homes Peel Region',
    'new build homes GTA',
    'Mississauga new home community 2027',
    'extended deposit structure Mississauga',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Novella | New Preconstruction Homes in Meadowvale, Mississauga',
    description:
      'New 38\', 41\' & 50\' detached homes in Meadowvale, Mississauga. Extended deposits, est. occupancy 2027. Independent VIP registration — not the builder.',
    type: 'website',
    locale: 'en_CA',
    url: SITE_URL,
    siteName: SITE_NAME,
  },
}

export const viewport: Viewport = {
  themeColor: '#234d35',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
      description:
        'Independent VIP registration and information for Novella preconstruction detached homes in Meadowvale, Mississauga.',
    },
    {
      '@type': 'ResidentialComplex',
      name: 'Novella',
      description:
        'Preconstruction single-detached homes on 38, 41, and 50-foot lots in Meadowvale, Mississauga.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Lisgar Drive & Doug Leavens Boulevard',
        addressLocality: 'Mississauga',
        addressRegion: 'ON',
        addressCountry: 'CA',
      },
      numberOfAccommodationUnits: '100+',
      developer: {
        '@type': 'Organization',
        name: BUILDER.name,
        url: BUILDER.novellaUrl,
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Where are Novella detached homes in Mississauga?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Novella is in Meadowvale, Mississauga, near Lisgar Drive and Doug Leavens Boulevard, with 38, 41, and 50-foot detached lots.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who is the builder of Novella Mississauga?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Greenpark Group is the developer. newnovellahomes.ca is an independent registration site, not the builder.',
          },
        },
      ],
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
