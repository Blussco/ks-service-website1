import { Metadata } from 'next'
import { siteConfig } from '@/config/site'
import { generatePageMetadata, generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Streifendienst & Revierfahrten Rhein-Main',
  description: `Mobiler Streifendienst und Revierfahrten der ${siteConfig.companyName}: Regelmäßige Kontrollfahrten für Ihre Objekte in Flörsheim und der Rhein-Main-Region.`,
  path: '/sicherheitsdienst/streifendienst',
})

export default function StreifendienstPage() {
  const breadcrumbs = [
    { name: 'Leistungen', href: '/leistungen' },
    { name: 'Sicherheitsdienst', href: '/sicherheitsdienst' },
    { name: 'Streifendienst' },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: 'Streifendienst und Revierfahrten',
              description: 'Mobile Sicherheit durch regelmäßige Kontrollfahrten und Bestreifung in der Rhein-Main-Region.',
              url: '/sicherheitsdienst/streifendienst',
              category: 'security',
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
              { name: 'Sicherheitsdienst', url: '/sicherheitsdienst' },
              { name: 'Streifendienst', url: '/sicherheitsdienst/streifendienst' },
            ])
          ),
        }}
      />

      <Hero
        badge="Mobile Sicherheit"
        title="Streifendienst & Revierfahrten – Präsenz zeigen, Sicherheit schaffen"
        description="Regelmäßige Kontrollfahrten und Bestreifung bieten effektiven Schutz für Ihre Objekte – flexibel, kosteneffizient und mit abschreckender Wirkung."
        primaryCTA={{ text: 'Streifendienst anfragen', href: '/kontakt' }}
        size="small"
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      <Section background="light">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-dark-900 mb-6">Mobile Sicherheit für Ihre Objekte</h2>
            <div className="space-y-4 text-dark-600">
              <p>
                Nicht jedes Objekt erfordert eine permanente Bewachung – aber regelmäßige Kontrollen können entscheidend sein, um Schäden, Einbrüche oder Vandalismus zu verhindern. Unser Streifendienst bietet eine kosteneffiziente Alternative zur stationären Bewachung.
              </p>
              <p>
                Unsere Sicherheitsmitarbeiter führen in festgelegten Intervallen Kontrollfahrten durch. Sie überprüfen Zugänge, dokumentieren Auffälligkeiten und greifen bei Bedarf ein. Die regelmäßige Präsenz hat eine abschreckende Wirkung auf potenzielle Täter.
              </p>
              <p>
                Von {siteConfig.city} aus erreichen wir alle Einsatzorte in der Rhein-Main-Region schnell und zuverlässig – auch außerhalb der üblichen Geschäftszeiten.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-dark-900 mb-4">Unsere Streifendienst-Leistungen</h3>
            {[
              'Regelmäßige Kontrollfahrten (nach individuellem Plan)',
              'Außen- und Innenkontrollen',
              'Verschlusskontrolle und Schließdienste',
              'Überprüfung technischer Anlagen',
              'Alarmverfolgung und Intervention',
              'Dokumentation per digitalem Wächterkontrollsystem',
              'Sofortmeldung bei Unregelmäßigkeiten',
              'Wochenend- und Feiertagskontrollen',
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg">
                <svg className="w-5 h-5 text-primary-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-dark-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section background="white">
        <SectionHeader
          subtitle="Vorteile"
          title="Warum Streifendienst?"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Kosteneffizient',
              description: 'Regelmäßige Kontrollen sind günstiger als permanente Bewachung, bieten aber dennoch effektiven Schutz.',
              icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
            },
            {
              title: 'Abschreckend',
              description: 'Regelmäßige, sichtbare Präsenz schreckt potenzielle Täter ab und verhindert Straftaten.',
              icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              ),
            },
            {
              title: 'Flexibel',
              description: 'Kontrollintervalle und Routenpläne passen wir individuell an Ihre Anforderungen an.',
              icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              ),
            },
          ].map((item, index) => (
            <div key={index} className="card text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-500/20 to-primary-500/20 text-primary-600 mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-dark-900 mb-3">{item.title}</h3>
              <p className="text-dark-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="light">
        <SectionHeader
          subtitle="Einsatzbereiche"
          title="Streifendienst für verschiedene Objekte"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            'Gewerbeparks und Industriegebiete',
            'Einkaufszentren und Einzelhandel',
            'Wohnanlagen und Tiefgaragen',
            'Baustellen und Rohbauten',
            'Leerstehende Immobilien',
            'Außenlager und Freigelände',
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3 p-5 bg-white border border-gray-200 rounded-xl">
              <svg className="w-6 h-6 text-primary-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-dark-700">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <CTASection
        title="Interesse an regelmäßigen Kontrollen?"
        description="Wir erstellen Ihnen einen individuellen Routenplan für Ihre Objekte."
        primaryCTA={{ text: 'Jetzt anfragen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
