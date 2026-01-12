import { Metadata } from 'next'
import { siteConfig } from '@/config/site'

interface GenerateMetadataProps {
  title: string
  description: string
  path?: string
  noIndex?: boolean
  ogImage?: string
}

export function generatePageMetadata({
  title,
  description,
  path = '',
  noIndex = false,
  ogImage,
}: GenerateMetadataProps): Metadata {
  const url = `${siteConfig.baseUrl}${path}`
  const fullTitle = path === '/' || path === '' 
    ? title 
    : `${title} | ${siteConfig.shortName}`

  return {
    title: fullTitle,
    description,
    robots: noIndex ? 'noindex, nofollow' : 'index, follow',
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.companyName,
      locale: 'de_DE',
      type: 'website',
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
  }
}

// Schema.org JSON-LD Generators
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.companyName,
    url: siteConfig.baseUrl,
    logo: `${siteConfig.baseUrl}/logo.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.phone,
      contactType: 'customer service',
      areaServed: 'DE',
      availableLanguage: 'German',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.zip,
      addressCountry: 'DE',
    },
    sameAs: Object.values(siteConfig.social).filter(Boolean),
  }
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteConfig.baseUrl}/#localbusiness`,
    name: siteConfig.companyName,
    description: siteConfig.defaultDescription,
    url: siteConfig.baseUrl,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.zip,
      addressRegion: siteConfig.state,
      addressCountry: 'DE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 50.0167, // Flörsheim coordinates - adjust as needed
      longitude: 8.4333,
    },
    areaServed: siteConfig.serviceAreas.map(area => ({
      '@type': 'City',
      name: area,
    })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
    ],
    priceRange: '$$',
  }
}

interface ServiceSchemaProps {
  name: string
  description: string
  url: string
  category: 'security' | 'cleaning'
}

export function generateServiceSchema({ name, description, url, category }: ServiceSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${siteConfig.baseUrl}${url}`,
    provider: {
      '@type': 'LocalBusiness',
      name: siteConfig.companyName,
      address: {
        '@type': 'PostalAddress',
        addressLocality: siteConfig.address.city,
        addressCountry: 'DE',
      },
    },
    areaServed: siteConfig.serviceAreas.map(area => ({
      '@type': 'City',
      name: area,
    })),
    serviceType: category === 'security' ? 'Sicherheitsdienst' : 'Reinigungsdienst',
  }
}

interface FAQItem {
  question: string
  answer: string
}

export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteConfig.baseUrl}${item.url}`,
    })),
  }
}
