import { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/config/site'
import { generatePageMetadata, generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import ProcessSteps from '@/components/ui/ProcessSteps'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Objektschutz Flörsheim & Rhein-Main – Professionelle Bewachung',
  description: `Zuverlässiger Objektschutz der ${siteConfig.companyName}: Professionelle Bewachung von Gewerbeimmobilien, Industrieanlagen und Baustellen in Flörsheim und der Rhein-Main-Region.`,
  path: '/sicherheitsdienst/objektschutz',
})

export default function ObjektschutzPage() {
  const breadcrumbs = [
    { name: 'Leistungen', href: '/leistungen' },
    { name: 'Sicherheitsdienst', href: '/sicherheitsdienst' },
    { name: 'Objektschutz' },
  ]

  const processSteps = [
    {
      title: 'Bedarfsanalyse',
      description: 'In einem persönlichen Gespräch erfassen wir Ihre Anforderungen und besichtigen auf Wunsch das zu schützende Objekt.',
    },
    {
      title: 'Sicherheitskonzept',
      description: 'Wir entwickeln ein maßgeschneidertes Bewachungskonzept mit Dienstanweisungen und Notfallplänen.',
    },
    {
      title: 'Personalauswahl',
      description: 'Wir wählen geeignete Mitarbeiter aus und weisen sie gründlich in die objektspezifischen Besonderheiten ein.',
    },
    {
      title: 'Einsatzbeginn',
      description: 'Nach der Einarbeitung übernehmen unsere Sicherheitskräfte zuverlässig die Bewachung Ihres Objekts.',
    },
    {
      title: 'Laufende Betreuung',
      description: 'Regelmäßige Qualitätskontrollen und persönlicher Kontakt stellen die gleichbleibende Servicequalität sicher.',
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: 'Objektschutz',
              description: 'Professionelle Bewachung von Gewerbeimmobilien, Industrieanlagen und Baustellen in der Rhein-Main-Region.',
              url: '/sicherheitsdienst/objektschutz',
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
              { name: 'Objektschutz', url: '/sicherheitsdienst/objektschutz' },
            ])
          ),
        }}
      />

      <Hero
        badge="Sicherheitsdienst"
        title="Objektschutz – Ihr Eigentum in sicheren Händen"
        description="Professionelle Bewachung für Gewerbeimmobilien, Industrieanlagen, Baustellen und Privatobjekte. Wir schützen Ihre Werte zuverlässig und diskret."
        primaryCTA={{ text: 'Objektschutz anfragen', href: '/kontakt' }}
        size="small"
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Leistungsbeschreibung */}
      <Section background="light">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-dark-900 mb-6">Professioneller Objektschutz für die Rhein-Main-Region</h2>
            <div className="space-y-4 text-dark-600">
              <p>
                Der Objektschutz bildet das Fundament unserer Sicherheitsdienstleistungen. Ob Gewerbeimmobilie, Produktionsstätte, Logistikzentrum oder Baustelle – wir schützen Ihr Eigentum vor unbefugtem Zutritt, Vandalismus und Diebstahl.
              </p>
              <p>
                Unsere Sicherheitsmitarbeiter sind speziell für die Objektbewachung geschult. Sie führen regelmäßige Kontrollgänge durch, überwachen Zugänge, dokumentieren Vorkommnisse und handeln im Ernstfall souverän und besonnen.
              </p>
              <p>
                Von unserem Standort in {siteConfig.city} aus sind wir in der gesamten Rhein-Main-Region im Einsatz und können bei Bedarf schnell zusätzliches Personal mobilisieren.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-dark-900 mb-4">Unsere Objektschutz-Leistungen</h3>
            {[
              'Stationäre Bewachung (Tag/Nacht/24h)',
              'Zutrittskontrolle und Besuchermanagement',
              'Regelmäßige Kontrollgänge und Schließdienste',
              'Alarmverfolgung und Intervention',
              'Baustellenbewachung',
              'Schlüsselverwaltung',
              'Dokumentation und Berichtswesen',
              'Notfall- und Krisenmanagement',
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
                <svg className="w-5 h-5 text-primary-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-dark-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Einsatzbereiche */}
      <Section background="white">
        <SectionHeader
          subtitle="Einsatzbereiche"
          title="Objektschutz für alle Branchen"
          description="Wir schützen unterschiedlichste Objekte und passen unser Konzept an die spezifischen Anforderungen an."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Gewerbeimmobilien',
              description: 'Bürogebäude, Einkaufszentren, Gewerbeparks – wir sichern Ihre Immobilie professionell ab.',
            },
            {
              title: 'Industrie & Produktion',
              description: 'Werksgelände, Produktionshallen und Lagerbereiche erfordern besondere Sicherheitskonzepte.',
            },
            {
              title: 'Logistik & Transport',
              description: 'Logistikzentren, Umschlagplätze und Parkflächen für Fahrzeuge und Waren.',
            },
            {
              title: 'Baustellen',
              description: 'Schutz vor Materialdiebstahl und Vandalismus während der Bauphase.',
            },
            {
              title: 'Leerstehende Objekte',
              description: 'Bewachung von temporär ungenutzten Gebäuden und Grundstücken.',
            },
            {
              title: 'Privatobjekte',
              description: 'Diskrete Bewachung von Privatimmobilien und Grundstücken.',
            },
          ].map((item, index) => (
            <div key={index} className="card">
              <h3 className="font-semibold text-dark-900 mb-2">{item.title}</h3>
              <p className="text-sm text-dark-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Ablauf */}
      <Section background="light">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionHeader
              subtitle="Ablauf"
              title="So starten wir die Zusammenarbeit"
              description="Von der ersten Anfrage bis zum laufenden Objektschutz – wir begleiten Sie durch jeden Schritt."
              centered={false}
            />
          </div>
          <ProcessSteps steps={processSteps} />
        </div>
      </Section>

      {/* Weitere Sicherheitsleistungen */}
      <Section background="white">
        <SectionHeader
          subtitle="Weitere Leistungen"
          title="Ergänzende Sicherheitsdienste"
        />

        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/sicherheitsdienst/veranstaltungssicherheit" className="card group">
            <h3 className="font-semibold text-dark-900 group-hover:text-primary-700 transition-colors mb-2">
              Veranstaltungssicherheit
            </h3>
            <p className="text-sm text-dark-600">Sicherheitspersonal für Events aller Größen</p>
          </Link>
          <Link href="/sicherheitsdienst/empfang-pfoertner" className="card group">
            <h3 className="font-semibold text-dark-900 group-hover:text-primary-700 transition-colors mb-2">
              Empfangs- & Pförtnerdienst
            </h3>
            <p className="text-sm text-dark-600">Repräsentativer Empfang und Zutrittskontrolle</p>
          </Link>
          <Link href="/sicherheitsdienst/streifendienst" className="card group">
            <h3 className="font-semibold text-dark-900 group-hover:text-primary-700 transition-colors mb-2">
              Streifendienst
            </h3>
            <p className="text-sm text-dark-600">Mobile Kontrollen und Revierfahrten</p>
          </Link>
        </div>
      </Section>

      <CTASection
        title="Objektschutz nach Maß"
        description="Lassen Sie uns Ihr Objekt gemeinsam besichtigen und ein passendes Sicherheitskonzept entwickeln."
        primaryCTA={{ text: 'Beratungstermin vereinbaren', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
