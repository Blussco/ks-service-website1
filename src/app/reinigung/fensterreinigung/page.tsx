import { Metadata } from 'next'
import { siteConfig } from '@/config/site'
import { generatePageMetadata, generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Fensterreinigung Flörsheim & Rhein-Main',
  description: `Professionelle Fensterreinigung der ${siteConfig.companyName}: Streifenfreie Glasflächen für Bürogebäude, Gewerbeimmobilien und Privathäuser in der Rhein-Main-Region.`,
  path: '/reinigung/fensterreinigung',
})

export default function FensterreinigungPage() {
  const breadcrumbs = [
    { name: 'Leistungen', href: '/leistungen' },
    { name: 'Reinigung', href: '/reinigungsfirma' },
    { name: 'Fensterreinigung' },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: 'Fensterreinigung',
              description: 'Streifenfreie Glasreinigung für Büros, Geschäfte und Privatobjekte in der Rhein-Main-Region.',
              url: '/reinigung/fensterreinigung',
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
              { name: 'Reinigung', url: '/reinigungsfirma' },
              { name: 'Fensterreinigung', url: '/reinigung/fensterreinigung' },
            ])
          ),
        }}
      />

      <Hero
        badge="Glasreinigung"
        title="Fensterreinigung – Klarer Durchblick für Ihr Unternehmen"
        description="Saubere Fenster lassen Räume heller wirken und hinterlassen einen gepflegten Eindruck. Unsere professionelle Fensterreinigung sorgt für streifenfreie Ergebnisse."
        primaryCTA={{ text: 'Fensterreinigung anfragen', href: '/kontakt' }}
        size="small"
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      <Section background="light">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-dark-900 mb-6">Professionelle Glasreinigung für jede Höhe</h2>
            <div className="space-y-4 text-dark-600">
              <p>
                Fenster sind mehr als nur funktionale Elemente – sie prägen maßgeblich den Eindruck, den Ihre Räumlichkeiten auf Besucher und Mitarbeiter machen. Saubere Glasflächen lassen Tageslicht ungehindert einströmen und unterstreichen die Wertigkeit Ihrer Immobilie.
              </p>
              <p>
                Unsere Fensterreinigung umfasst alle Arten von Glasflächen: von ebenerdigen Schaufenstern bis zu schwer zugänglichen Oberlichtern. Wir arbeiten mit modernen Techniken wie Teleskopstangen und osmosegefiltertem Wasser für streifenfreie Ergebnisse.
              </p>
              <p>
                Regelmäßige Fensterreinigung verhindert hartnäckige Ablagerungen und erhält die Transparenz Ihrer Glasflächen langfristig.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-dark-900 mb-4">Unsere Fensterreinigung umfasst</h3>
            {[
              'Reinigung von Fenstern und Rahmen',
              'Schaufensterreinigung',
              'Glasfassadenreinigung',
              'Wintergartenreinigung',
              'Oberlicht- und Dachfensterreinigung',
              'Glastrennwände und Türen',
              'Reinigung mit osmosefiltertem Wasser',
              'Höhenarbeiten mit Teleskoptechnik',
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
          subtitle="Einsatzbereiche"
          title="Fensterreinigung für alle Objekte"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Bürogebäude', description: 'Regelmäßige Reinigung für klare Sicht am Arbeitsplatz' },
            { title: 'Einzelhandel', description: 'Makellose Schaufenster als Aushängeschild' },
            { title: 'Gastronomie', description: 'Einladende Atmosphäre durch saubere Glasfronten' },
            { title: 'Arztpraxen', description: 'Hygienische Reinigung für Gesundheitseinrichtungen' },
            { title: 'Wohnanlagen', description: 'Treppenhausfenster und Gemeinschaftsflächen' },
            { title: 'Privathäuser', description: 'Gründliche Reinigung für Ihr Zuhause' },
          ].map((item, index) => (
            <div key={index} className="card">
              <h3 className="font-semibold text-dark-900 mb-2">{item.title}</h3>
              <p className="text-sm text-dark-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="light">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-dark-900 mb-6">Modernste Reinigungstechnik</h2>
          <p className="text-lg text-dark-600 mb-8">
            Für optimale Ergebnisse setzen wir auf moderne Reinigungsmethoden. Osmosegefiltertes Wasser hinterlässt keine Rückstände und ermöglicht streifenfreie Sauberkeit ohne aggressive Chemikalien.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card">
              <div className="text-3xl mb-3">💧</div>
              <h3 className="font-semibold text-dark-900 mb-2">Osmosewasser</h3>
              <p className="text-sm text-dark-600">Mineralarmes Wasser für schlierenfreie Ergebnisse</p>
            </div>
            <div className="card">
              <div className="text-3xl mb-3">📏</div>
              <h3 className="font-semibold text-dark-900 mb-2">Teleskopstangen</h3>
              <p className="text-sm text-dark-600">Sichere Reinigung auch in größeren Höhen</p>
            </div>
            <div className="card">
              <div className="text-3xl mb-3">🌿</div>
              <h3 className="font-semibold text-dark-900 mb-2">Umweltfreundlich</h3>
              <p className="text-sm text-dark-600">Verzicht auf aggressive Chemikalien</p>
            </div>
          </div>
        </div>
      </Section>

      <CTASection
        title="Für den klaren Durchblick"
        description="Kontaktieren Sie uns für ein Angebot zur professionellen Fensterreinigung."
        primaryCTA={{ text: 'Jetzt anfragen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
