import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { siteConfig } from '@/config/site'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { ConsentProvider } from '@/context/ConsentContext'
import Analytics from '@/components/Analytics'
import CookieBanner from '@/components/CookieBanner'
import CookieSettingsModal from '@/components/CookieSettingsModal'
import { generateOrganizationSchema, generateLocalBusinessSchema } from '@/lib/seo'

// Nur eine Font laden für bessere Performance
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: siteConfig.defaultTitle,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.defaultDescription,
  keywords: [
    'Sicherheitsdienst',
    'Reinigungsfirma',
    'Flörsheim am Main',
    'Rhein-Main',
    'Objektschutz',
    'Gebäudereinigung',
    'Security',
    'Wachdienst',
    'Büroreinigung',
    'Frankfurt',
  ],
  authors: [{ name: siteConfig.companyName }],
  creator: siteConfig.companyName,
  publisher: siteConfig.companyName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  // Google Search Console Verification
  verification: {
    google: 'G9VxbOiZKUUAy3jTl5eK3JUmP42wr17VPxqZjIuNBi4',
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: siteConfig.baseUrl,
    siteName: siteConfig.companyName,
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateOrganizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateLocalBusinessSchema()),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <ConsentProvider>
          <Analytics />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CookieBanner />
          <CookieSettingsModal />
        </ConsentProvider>
      </body>
    </html>
  )
}
