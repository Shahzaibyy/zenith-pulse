import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { SITE, SERVICES, CITIES } from '@/lib/seo-data'
import { JsonLd } from '@/components/site-chrome'

import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

const DEFAULT_TITLE = 'Zenith Pulse | Software House in Pakistan — POS, Apps & Websites'
const DEFAULT_DESC =
  'Software house in Pakistan building POS systems, restaurant, pharmacy, hospital, school, real estate and mart software, ERP, delivery apps, mobile apps, websites and AI chatbots.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: DEFAULT_TITLE, template: '%s | Zenith Pulse' },
  description: DEFAULT_DESC,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: 'technology',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_PK',
    url: '/',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESC,
  },
  twitter: { card: 'summary_large_image', title: DEFAULT_TITLE, description: DEFAULT_DESC },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  // Only needed if Search Console is verified with the HTML-tag method: set this env var in Vercel.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
}

export const viewport: Viewport = { themeColor: '#07080b' }

const orgLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/zenithpulse-logo.svg`,
      image: `${SITE.url}/opengraph-image`,
      description: DEFAULT_DESC,
      telephone: SITE.phone,
      email: SITE.email,
      priceRange: '$$',
      address: { '@type': 'PostalAddress', addressLocality: SITE.locality, addressRegion: SITE.region, addressCountry: SITE.country },
      areaServed: [{ '@type': 'Country', name: 'Pakistan' }, ...CITIES.map((c) => ({ '@type': 'City', name: c.name })), { '@type': 'Country', name: 'Saudi Arabia' }],
      contactPoint: [
        { '@type': 'ContactPoint', telephone: SITE.phone, contactType: 'sales', areaServed: 'PK', availableLanguage: ['English', 'Urdu'] },
        { '@type': 'ContactPoint', telephone: SITE.phoneKsa, contactType: 'sales', areaServed: 'SA', availableLanguage: ['English', 'Arabic', 'Urdu'] },
      ],
      sameAs: [SITE.linkedin],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Software and IT services',
        itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE.url}/services/${s.slug}` } })),
      },
    },
    { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url, name: SITE.name, inLanguage: 'en-PK', publisher: { '@id': `${SITE.url}/#organization` } },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <JsonLd data={orgLd} />
        {children}
      </body>
    </html>
  )
}
