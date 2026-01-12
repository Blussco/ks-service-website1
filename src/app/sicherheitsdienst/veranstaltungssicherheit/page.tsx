import { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/config/site'
import { generatePageMetadata, generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Veranstaltungssicherheit Rhein-Main – Event Security',
  description: `Professionelle Veranstaltungssicherheit der ${siteConfig.companyName}: Erfahrene Security für Events, Messen, Konzerte und Firmenveranstaltungen in der Rhein-Main-Region.`,
  path: '/sicherheitsdienst/veranstaltungssicherheit',
})

export default function VeranstaltungssicherheitPage() {
  const breadcrumbs = [
    { name: 'Leistungen', href: '/leistungen' },
    { name: 'Sicherheitsdienst', href: '/sicherheitsdienst' },
    { name: 'Veranstaltungssicherheit' },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: 'Veranstaltungssicherheit',
              description: 'Professionelle Security für Events, Messen, Konzerte und Firmenveranstaltungen in der Rhein-Main-Region.',
              url: '/sicherheitsdienst/veranstaltungssicherheit',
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
              { name: 'Veranstaltungssicherheit', url: '/sicherheitsdienst/veranstaltungssicherheit' },
            ])
          ),
        }}
      />

      <Hero
        badge="Event Security"
        title="Veranstaltungssicherheit – Sichere Events in der Rhein-Main-Region"
        description="Von der Firmenfeier bis zum Großevent: Unser erfahrenes Sicherheitspersonal sorgt für sichere und reibungslose Veranstaltungen."
        primaryCTA={{ text: 'Event-Security anfragen', href: '/kontakt' }}
        size="small"
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      <Section background="light">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-dark-900 mb-6">Professionelle Sicherheit für Ihre Veranstaltung</h2>
            <div className="space-y-4 text-dark-600">
              <p>
                Jede Veranstaltung ist einzigartig – und erfordert ein individuelles Sicherheitskonzept. Die {siteConfig.companyName} bietet erfahrenes Sicherheitspersonal für Events jeder Größe: von der intimen Firmenfeier bis zur großen Messe.
              </p>
              <p>
                Unsere Event-Security-Teams sind speziell für den Umgang mit großen Menschenmengen geschult. Sie agieren professionell, freundlich und durchsetzungsstark – immer mit dem Ziel, Ihre Gäste und Ihr Event zu schützen.
              </p>
              <p>
                Als regionaler Dienstleister mit Sitz in {siteConfig.city} kennen wir die Veranstaltungsorte in der Rhein-Main-Region und können schnell auf Ihre Anforderungen reagieren.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-dark-900 mb-4">Unsere Event-Security-Leistungen</h3>
            {[
              'Einlasskontrollen und Ticketkontrolle',
              'Personenschutz für VIPs und Künstler',
              'Crowdmanagement und Besucherlenkung',
              'Bühnen- und Backstage-Sicherheit',
              'Parkplatzbewachung',
              'Garderobensicherheit',
              'Nachtragsdienste und Veranstaltungsabbau',
              'Notfall- und Evakuierungsplanung',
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
          subtitle="Veranstaltungsarten"
          title="Event-Security für alle Anlässe"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Firmenfeiern & Galas', description: 'Diskreter Schutz für Ihre geschäftlichen Veranstaltungen' },
            { title: 'Messen & Kongresse', description: 'Professionelle Sicherheit für Aussteller und Besucher' },
            { title: 'Konzerte & Festivals', description: 'Erfahrene Crews für Musikveranstaltungen jeder Größe' },
            { title: 'Sportveranstaltungen', description: 'Sicherheit bei Sportereignissen und Wettkämpfen' },
            { title: 'Stadtfeste & Märkte', description: 'Bewachung und Ordnungsdienste im öffentlichen Raum' },
            { title: 'Private Feiern', description: 'Diskrete Sicherheit für Hochzeiten und private Events' },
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
          <h2 className="text-dark-900 mb-6">Früh planen, sicher feiern</h2>
          <p className="text-lg text-dark-600 mb-8">
            Für eine optimale Vorbereitung empfehlen wir, uns frühzeitig zu kontaktieren. So können wir gemeinsam ein passendes Sicherheitskonzept entwickeln und das richtige Team zusammenstellen. Bei kurzfristigen Anfragen sind wir dennoch flexibel – sprechen Sie uns an.
          </p>
          <Link href="/kontakt" className="btn-primary">
            Veranstaltung absichern
          </Link>
        </div>
      </Section>

      <CTASection
        title="Planen Sie ein Event?"
        description="Lassen Sie uns gemeinsam ein maßgeschneidertes Sicherheitskonzept für Ihre Veranstaltung entwickeln."
        primaryCTA={{ text: 'Jetzt anfragen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
