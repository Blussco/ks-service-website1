import { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig, securityServices, cleaningServices, locations } from '@/config/site'
import { generatePageMetadata } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import ServiceCard from '@/components/ui/ServiceCard'
import TrustBadges from '@/components/ui/TrustBadges'
import CTASection from '@/components/ui/CTASection'
import LocationCard from '@/components/ui/LocationCard'

export const metadata: Metadata = generatePageMetadata({
  title: siteConfig.defaultTitle,
  description: siteConfig.defaultDescription,
  path: '/',
})

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        badge="Sicherheit & Sauberkeit aus einer Hand"
        title="Ihr zuverlässiger Partner für Sicherheitsdienst & Reinigung"
        description={`Die ${siteConfig.companyName} bietet professionelle Sicherheits- und Reinigungsdienstleistungen in ${siteConfig.city} und der gesamten ${siteConfig.region}-Region. Zuverlässig, kurzfristig verfügbar und mit geschultem Personal.`}
        primaryCTA={{ text: 'Kostenloses Angebot anfragen', href: '/kontakt' }}
        secondaryCTA={{ text: 'Unsere Leistungen', href: '/leistungen' }}
        size="large"
      />

      {/* Trust Badges */}
      <Section background="white">
        <TrustBadges />
      </Section>

      {/* Sicherheitsdienst Section */}
      <Section background="light" id="sicherheit">
        <SectionHeader
          subtitle="Sicherheitsdienst"
          title="Professioneller Schutz für Ihr Unternehmen"
          description="Vom Objektschutz bis zur Veranstaltungssicherheit – unser geschultes Sicherheitspersonal sorgt für Ihren Schutz."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {securityServices.map((service) => (
            <ServiceCard
              key={service.slug}
              title={service.name}
              description={service.shortDescription}
              href={`/sicherheitsdienst/${service.slug}`}
              icon={service.icon as 'shield' | 'users' | 'door' | 'car'}
            />
          ))}
        </div>

        <div className="text-center">
          <Link href="/sicherheitsdienst" className="btn-secondary">
            Alle Sicherheitsleistungen ansehen
          </Link>
        </div>
      </Section>

      {/* Reinigung Section */}
      <Section background="white" id="reinigung">
        <SectionHeader
          subtitle="Reinigungsservice"
          title="Professionelle Gebäudereinigung"
          description="Saubere Räumlichkeiten sind das Aushängeschild Ihres Unternehmens. Wir sorgen für Hygiene und Wohlbefinden."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {cleaningServices.map((service) => (
            <ServiceCard
              key={service.slug}
              title={service.name}
              description={service.shortDescription}
              href={`/reinigung/${service.slug}`}
              icon={service.icon as 'sparkles' | 'building' | 'window' | 'hammer'}
            />
          ))}
        </div>

        <div className="text-center">
          <Link href="/reinigungsfirma" className="btn-secondary">
            Alle Reinigungsleistungen ansehen
          </Link>
        </div>
      </Section>

      {/* Warum KS Service */}
      <Section background="primary">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader
              subtitle="Warum KS Service"
              title="Was uns auszeichnet"
              description="Als inhabergeführtes Unternehmen legen wir besonderen Wert auf Qualität, Zuverlässigkeit und persönlichen Kontakt."
              centered={false}
            />

            <ul className="space-y-4">
              {[
                {
                  title: 'Zuverlässig & kurzfristig',
                  description: 'Schnelle Reaktionszeiten und flexible Einsatzplanung – auch bei kurzfristigen Anfragen.',
                },
                {
                  title: 'Geschultes Personal',
                  description: 'Regelmäßige Weiterbildungen und Qualifikationsnachweise für alle Mitarbeiter.',
                },
                {
                  title: 'Transparente Abläufe',
                  description: 'Klare Kommunikation, dokumentierte Prozesse und nachvollziehbare Abrechnungen.',
                },
                {
                  title: 'Regionale Präsenz',
                  description: `Mit Sitz in ${siteConfig.city} sind wir in der gesamten ${siteConfig.region}-Region schnell vor Ort.`,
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

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-white border border-gray-200 shadow-lg p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl md:text-8xl font-display font-bold text-primary-700 mb-4">
                  24/7
                </div>
                <p className="text-xl text-dark-600">
                  Erreichbarkeit für<br />Sicherheitseinsätze
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Standorte Teaser */}
      <Section background="light" id="standorte">
        <SectionHeader
          subtitle="Einsatzgebiet"
          title="Aktiv in der Rhein-Main-Region"
          description={`Von unserem Firmensitz in ${siteConfig.city} aus betreuen wir Kunden in der gesamten Region – von Frankfurt bis Mainz, von Wiesbaden bis Darmstadt.`}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {locations.slice(0, 6).map((location) => (
            <LocationCard
              key={location.slug}
              name={location.name}
              slug={location.slug}
              region={location.region}
              description={location.description}
              isHeadquarters={location.isHeadquarters}
            />
          ))}
        </div>

        <div className="text-center">
          <Link href="/standorte" className="btn-secondary">
            Alle Standorte anzeigen
          </Link>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Bereit für professionelle Unterstützung?"
        description="Kontaktieren Sie uns für ein unverbindliches Erstgespräch. Wir erstellen Ihnen gerne ein individuelles Angebot."
        primaryCTA={{ text: 'Jetzt Angebot anfragen', href: '/kontakt' }}
        secondaryCTA={{ text: 'Rückruf anfordern', href: '/kontakt#rueckruf' }}
      />
    </>
  )
}
