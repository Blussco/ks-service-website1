import { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig, cleaningServices } from '@/config/site'
import { generatePageMetadata, generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import ServiceCard from '@/components/ui/ServiceCard'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Reinigungsfirma Flörsheim & Rhein-Main – Gebäudereinigung',
  description: `Professionelle Reinigungsfirma ${siteConfig.companyName} in Flörsheim am Main: Unterhaltsreinigung, Büroreinigung, Fensterreinigung und Grundreinigung für die Rhein-Main-Region.`,
  path: '/reinigungsfirma',
})

export default function ReinigungsfirmaPage() {
  const breadcrumbs = [
    { name: 'Leistungen', href: '/leistungen' },
    { name: 'Reinigung' },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: 'Gebäudereinigung',
              description: `Professionelle Reinigungsdienstleistungen der ${siteConfig.companyName}: Unterhaltsreinigung, Büroreinigung, Fensterreinigung und Grundreinigung in der Rhein-Main-Region.`,
              url: '/reinigungsfirma',
              category: 'cleaning',
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Startseite', url: '/' },
              { name: 'Leistungen', url: '/leistungen' },
              { name: 'Reinigung', url: '/reinigungsfirma' },
            ])
          ),
        }}
      />

      <Hero
        badge="Gebäudereinigung"
        title="Professionelle Reinigung für saubere Arbeitsumgebungen"
        description={`Die ${siteConfig.companyName} bietet umfassende Reinigungsdienstleistungen für Unternehmen in ${siteConfig.city} und der gesamten ${siteConfig.region}-Region. Gründlich, zuverlässig und mit Liebe zum Detail.`}
        primaryCTA={{ text: 'Reinigung anfragen', href: '/kontakt' }}
        secondaryCTA={{ text: 'Unsere Leistungen', href: '#leistungen' }}
        size="default"
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Intro */}
      <Section background="light">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-dark-900 mb-6">Sauberkeit schafft Wohlbefinden</h2>
          <div className="space-y-4 text-lg text-dark-600">
            <p>
              Saubere Räumlichkeiten sind mehr als eine Frage der Optik – sie beeinflussen Gesundheit, Produktivität und den Eindruck, den Ihr Unternehmen hinterlässt. Die {siteConfig.companyName} sorgt für gepflegte Arbeitsumgebungen, in denen sich Mitarbeiter und Besucher wohlfühlen.
            </p>
            <p>
              Unser erfahrenes Reinigungsteam arbeitet diskret, gründlich und nach Ihren individuellen Vorgaben. Ob tägliche Unterhaltsreinigung oder einmalige Intensivreinigung – wir passen unsere Leistungen an Ihre Bedürfnisse an.
            </p>
          </div>
        </div>
      </Section>

      {/* Leistungen */}
      <Section background="white" id="leistungen">
        <SectionHeader
          subtitle="Unsere Reinigungsleistungen"
          title="Für jeden Bedarf die passende Lösung"
          description="Von der regelmäßigen Büroreinigung bis zur einmaligen Baureinigung – wir bieten ein breites Spektrum an professionellen Reinigungsdienstleistungen."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cleaningServices.map((service) => (
            <ServiceCard
              key={service.slug}
              title={service.name}
              description={service.shortDescription}
              href={`/reinigung/${service.slug}`}
              icon={service.icon as 'sparkles' | 'building' | 'window' | 'hammer'}
              variant="featured"
            />
          ))}
        </div>
      </Section>

      {/* Vorteile */}
      <Section background="primary">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader
              subtitle="Ihre Vorteile"
              title="Warum KS Service für Ihre Reinigung?"
              centered={false}
            />

            <ul className="space-y-4">
              {[
                {
                  title: 'Qualifiziertes Personal',
                  description: 'Unsere Reinigungskräfte sind geschult und arbeiten nach standardisierten Verfahren.',
                },
                {
                  title: 'Moderne Reinigungsmethoden',
                  description: 'Wir setzen auf effiziente Techniken und hochwertige, umweltverträgliche Reinigungsmittel.',
                },
                {
                  title: 'Flexible Einsatzzeiten',
                  description: 'Reinigung zu Zeiten, die Ihren Betriebsablauf nicht stören – auch nachts oder am Wochenende.',
                },
                {
                  title: 'Transparente Kommunikation',
                  description: 'Fester Ansprechpartner und regelmäßige Qualitätskontrollen für konstante Ergebnisse.',
                },
                {
                  title: 'Regional verwurzelt',
                  description: `Mit Sitz in ${siteConfig.city} sind wir schnell vor Ort und kennen die Region.`,
                },
              ].map((item, index) => (
                <li key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-700 flex items-center justify-center">
                    <svg className="w-5 h-5 text-dark-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark-900 mb-1">{item.title}</h3>
                    <p className="text-dark-600 text-sm">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '100%', label: 'Kundenzufriedenheit' },
              { value: 'Tägl.', label: 'Verfügbar' },
              { value: 'Bio', label: 'Reinigungsmittel' },
              { value: 'Top', label: 'Qualität' },
            ].map((item, index) => (
              <div key={index} className="card bg-white text-center p-6">
                <div className="text-3xl font-display font-bold text-primary-700 mb-2">{item.value}</div>
                <p className="text-sm text-dark-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Branchen */}
      <Section background="light">
        <SectionHeader
          subtitle="Branchen"
          title="Reinigung für alle Bereiche"
          description="Wir reinigen Objekte unterschiedlichster Art und passen unsere Methoden an die spezifischen Anforderungen an."
        />

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            'Büro- und Verwaltungsgebäude',
            'Arztpraxen und Kliniken',
            'Einzelhandel und Showrooms',
            'Hotels und Gastronomie',
            'Industriehallen und Produktion',
            'Bildungseinrichtungen',
            'Fitnessstudios',
            'Wohnanlagen',
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
              <svg className="w-5 h-5 text-primary-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <span className="text-sm text-dark-700">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Einsatzgebiete */}
      <Section background="white">
        <SectionHeader
          subtitle="Einsatzgebiet"
          title="Reinigung in der Rhein-Main-Region"
          description={`Von unserem Standort in ${siteConfig.city} aus betreuen wir Kunden in der gesamten Region.`}
        />

        <div className="flex flex-wrap justify-center gap-3">
          {siteConfig.serviceAreas.map((area) => (
            <Link
              key={area}
              href={`/standorte/${area.toLowerCase().replace(/\s+/g, '-').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')}`}
              className="px-4 py-2 bg-gray-100 border border-gray-200 rounded-full text-dark-700 hover:text-primary-700 hover:border-primary-300 transition-colors"
            >
              {area}
            </Link>
          ))}
        </div>
      </Section>

      <CTASection
        title="Sauberkeit beginnt mit einem Anruf"
        description="Lassen Sie uns Ihre Anforderungen besprechen. Wir erstellen Ihnen ein individuelles Reinigungskonzept."
        primaryCTA={{ text: 'Kostenlose Beratung anfragen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
