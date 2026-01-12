import { MetadataRoute } from 'next'
import { siteConfig, securityServices, cleaningServices, locations } from '@/config/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.baseUrl

  // Statische Seiten
  const staticPages = [
    { url: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { url: '/leistungen', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/sicherheitsdienst', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/reinigungsfirma', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/qualifikationen', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/standorte', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/ueber-uns', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/referenzen', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/faq', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/kontakt', priority: 0.8, changeFrequency: 'monthly' as const },
  ]

  // Sicherheitsdienst-Unterseiten
  const securityPages = securityServices.map((service) => ({
    url: `/sicherheitsdienst/${service.slug}`,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  }))

  // Reinigung-Unterseiten
  const cleaningPages = cleaningServices.map((service) => ({
    url: `/reinigung/${service.slug}`,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  }))

  // Standortseiten
  const locationPages = locations.map((location) => ({
    url: `/standorte/${location.slug}`,
    priority: location.isHeadquarters ? 0.9 : 0.7,
    changeFrequency: 'monthly' as const,
  }))

  const allPages = [...staticPages, ...securityPages, ...cleaningPages, ...locationPages]

  return allPages.map((page) => ({
    url: `${baseUrl}${page.url}`,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }))
}
