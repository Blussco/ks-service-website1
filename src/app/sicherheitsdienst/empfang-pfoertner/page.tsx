import { Metadata } from 'next'
import { siteConfig } from '@/config/site'
import { generatePageMetadata, generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Empfangsdienst & Pförtnerdienst Rhein-Main',
  description: `Professioneller Empfangs- und Pförtnerdienst der ${siteConfig.companyName}: Repräsentative Empfangsmitarbeiter und zuverlässige Zutrittskontrolle für Unternehmen in der Rhein-Main-Region.`,
  path: '/sicherheitsdienst/empfang-pfoertner',
})

export default function EmpfangPfoertnerPage() {
  const breadcrumbs = [
    { name: 'Leistungen', href: '/leistungen' },
    { name: 'Sicherheitsdienst', href: '/sicherheitsdienst' },
    { name: 'Empfangs- & Pförtnerdienst' },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: 'Empfangs- und Pförtnerdienst',
              description: 'Repräsentative Empfangsmitarbeiter und zuverlässige Zutrittskontrolle für Unternehmen in der Rhein-Main-Region.',
              url: '/sicherheitsdienst/empfang-pfoertner',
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
              { name: 'Empfangsdienst', url: '/sicherheitsdienst/empfang-pfoertner' },
            ])
          ),
        }}
      />

      <Hero
        badge="Empfang & Pforte"
        title="Empfangs- & Pförtnerdienst – Der erste Eindruck zählt"
        description="Professionelle Empfangsmitarbeiter vereinen repräsentatives Auftreten mit zuverlässiger Zutrittskontrolle. Der Empfang ist die Visitenkarte Ihres Unternehmens."
        primaryCTA={{ text: 'Empfangsdienst anfragen', href: '/kontakt' }}
        size="small"
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      <Section background="light">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-dark-900 mb-6">Repräsentativer Empfang und sichere Zutrittskontrolle</h2>
            <div className="space-y-4 text-dark-600">
              <p>
                Der Empfangsbereich ist oft der erste Berührungspunkt zwischen Ihrem Unternehmen und Besuchern, Kunden oder Geschäftspartnern. Hier entscheidet sich der erste Eindruck – und der sollte positiv sein.
              </p>
              <p>
                Unsere Empfangsmitarbeiter kombinieren freundliches, professionelles Auftreten mit den Anforderungen eines modernen Sicherheitskonzepts. Sie begrüßen Ihre Gäste, führen Besucherregistrierungen durch und sorgen dafür, dass nur autorisierte Personen Zutritt erhalten.
              </p>
              <p>
                Je nach Bedarf übernehmen unsere Mitarbeiter auch administrative Aufgaben wie Telefonzentrale, Postverteilung oder die Koordination von Besprechungsräumen.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-dark-900 mb-4">Unsere Empfangsleistungen</h3>
            {[
              'Besucherempfang und -betreuung',
              'Besucherregistrierung und Ausweiserstellung',
              'Zutrittskontrolle und Ausweiskontrolle',
              'Telefonzentrale und Anrufweiterleitung',
              'Schlüsselverwaltung',
              'Postannahme und -verteilung',
              'Koordination von Besprechungsräumen',
              'Erste Anlaufstelle bei Notfällen',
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
          title="Empfangsdienst für verschiedene Branchen"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Bürogebäude', description: 'Professioneller Empfang für Bürokomplexe und Unternehmenszentralen' },
            { title: 'Industrieunternehmen', description: 'Pförtner- und Eingangskontrolle für Produktionsstätten' },
            { title: 'Öffentliche Einrichtungen', description: 'Empfangsdienste für Behörden und öffentliche Gebäude' },
            { title: 'Hotels & Gastronomie', description: 'Unterstützung an Rezeption und Eingangsbereichen' },
            { title: 'Gesundheitswesen', description: 'Empfang in Kliniken, Praxen und Pflegeeinrichtungen' },
            { title: 'Bildungseinrichtungen', description: 'Pförtnerdienste für Schulen und Hochschulen' },
          ].map((item, index) => (
            <div key={index} className="card">
              <h3 className="font-semibold text-dark-900 mb-2">{item.title}</h3>
              <p className="text-sm text-dark-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="light">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-dark-900 mb-6">Sicherheit trifft Gastfreundschaft</h2>
            <div className="space-y-4 text-dark-600">
              <p>
                Unsere Empfangsmitarbeiter verstehen sich als Gastgeber Ihres Unternehmens. Sie schaffen eine einladende Atmosphäre, ohne dabei die Sicherheitsanforderungen aus den Augen zu verlieren.
              </p>
              <p>
                Durch regelmäßige Schulungen in Kundenservice und Sicherheitsverfahren sind sie bestens auf ihre vielseitige Rolle vorbereitet. Sie handeln diskret, aufmerksam und stets im Sinne Ihres Unternehmens.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Freundlich', icon: '😊' },
              { label: 'Professionell', icon: '👔' },
              { label: 'Zuverlässig', icon: '✓' },
              { label: 'Diskret', icon: '🤫' },
            ].map((item, index) => (
              <div key={index} className="card text-center p-6">
                <span className="text-4xl mb-3 block">{item.icon}</span>
                <span className="font-medium text-dark-900">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CTASection
        title="Suchen Sie professionelles Empfangspersonal?"
        description="Wir stellen Ihnen zuverlässige Mitarbeiter zur Verfügung, die Ihre Unternehmenskultur repräsentieren."
        primaryCTA={{ text: 'Jetzt anfragen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
