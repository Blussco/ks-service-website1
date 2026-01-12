import { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig, securityServices } from '@/config/site'
import { generatePageMetadata, generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import ServiceCard from '@/components/ui/ServiceCard'
import TrustBadges from '@/components/ui/TrustBadges'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Sicherheitsdienst Flörsheim & Rhein-Main',
  description: `Professioneller Sicherheitsdienst der ${siteConfig.companyName} in Flörsheim am Main: Objektschutz, Veranstaltungssicherheit, Empfangsdienst und Streifenfahrten für die gesamte Rhein-Main-Region.`,
  path: '/sicherheitsdienst',
})

export default function SicherheitsdienstPage() {
  const breadcrumbs = [
    { name: 'Leistungen', href: '/leistungen' },
    { name: 'Sicherheitsdienst' },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: 'Sicherheitsdienst',
              description: `Professioneller Sicherheitsdienst der ${siteConfig.companyName}: Objektschutz, Veranstaltungssicherheit, Empfangsdienst und Streifenfahrten in der Rhein-Main-Region.`,
              url: '/sicherheitsdienst',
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
              { name: 'Leistungen', url: '/leistungen' },
              { name: 'Sicherheitsdienst', url: '/sicherheitsdienst' },
            ])
          ),
        }}
      />

      <Hero
        badge="Sicherheitsdienstleistungen"
        title="Professioneller Sicherheitsdienst für die Rhein-Main-Region"
        description={`Die ${siteConfig.companyName} bietet maßgeschneiderte Sicherheitslösungen für Unternehmen, Veranstaltungen und Privatpersonen. Mit Sitz in ${siteConfig.city} sind wir schnell und flexibel in der gesamten Region im Einsatz.`}
        primaryCTA={{ text: 'Sicherheitsberatung anfragen', href: '/kontakt' }}
        secondaryCTA={{ text: 'Unsere Leistungen', href: '#leistungen' }}
        size="default"
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Intro */}
      <Section background="light">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-dark-900 mb-6">Sicherheit mit Kompetenz und Erfahrung</h2>
          <div className="space-y-4 text-lg text-dark-600">
            <p>
              In einer Welt, in der Sicherheit immer wichtiger wird, brauchen Sie einen Partner, auf den Sie sich verlassen können. Die {siteConfig.companyName} verbindet professionelle Sicherheitsdienstleistungen mit persönlichem Service und regionaler Verbundenheit.
            </p>
            <p>
              Unsere Sicherheitsmitarbeiter sind nach § 34a GewO qualifiziert und werden regelmäßig geschult. Wir arbeiten diskret, aufmerksam und handeln im Ernstfall souverän und besonnen.
            </p>
          </div>
        </div>
      </Section>

      {/* Leistungen */}
      <Section background="white" id="leistungen">
        <SectionHeader
          subtitle="Unsere Sicherheitsleistungen"
          title="Maßgeschneiderter Schutz für jeden Bedarf"
          description="Ob dauerhafte Objektbewachung oder einmaliger Veranstaltungsschutz – wir passen unsere Dienstleistungen exakt an Ihre Anforderungen an."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {securityServices.map((service) => (
            <ServiceCard
              key={service.slug}
              title={service.name}
              description={service.shortDescription}
              href={`/sicherheitsdienst/${service.slug}`}
              icon={service.icon as 'shield' | 'users' | 'door' | 'car'}
              variant="featured"
            />
          ))}
        </div>
      </Section>

      {/* 24/7 */}
      <Section background="primary">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-dark-900 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              Rund um die Uhr
            </div>
            <h2 className="text-dark-900 mb-6">24/7 Erreichbarkeit für Ihre Sicherheit</h2>
            <div className="space-y-4 text-dark-700">
              <p>
                Sicherheitsrelevante Situationen halten sich nicht an Bürozeiten. Deshalb sind wir für unsere Kunden rund um die Uhr erreichbar – an 365 Tagen im Jahr.
              </p>
              <p>
                Ob Notfall, kurzfristiger Personalbedarf oder einfach eine dringende Frage: Unser Bereitschaftsteam steht Ihnen jederzeit zur Verfügung und koordiniert bei Bedarf sofortige Einsätze.
              </p>
            </div>
            <div className="mt-8">
              <Link href="/kontakt" className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold rounded-lg bg-primary-700 text-dark-900 hover:bg-primary-800 transition-all shadow-sm">
                Jetzt Kontakt aufnehmen
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-white border border-gray-200 shadow-lg flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-7xl md:text-9xl font-display font-bold text-primary-700 mb-4">
                  24/7
                </div>
                <p className="text-xl text-dark-600">
                  Notruf & Bereitschaft
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Qualifikationen */}
      <Section background="light">
        <SectionHeader
          subtitle="Qualifikation & Standards"
          title="Geprüfte Kompetenz"
          description="Unsere Sicherheitsmitarbeiter erfüllen alle gesetzlichen Anforderungen und werden kontinuierlich weitergebildet."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Sachkundeprüfung § 34a GewO',
              description: 'Alle Mitarbeiter verfügen über die erforderliche Sachkundeprüfung für Bewachungstätigkeiten.',
            },
            {
              title: 'Erste-Hilfe-Ausbildung',
              description: 'Regelmäßige Auffrischung der Erste-Hilfe-Kenntnisse für schnelles Handeln im Notfall.',
            },
            {
              title: 'Brandschutzhelfer',
              description: 'Ausbildung zum Brandschutzhelfer für präventives Handeln und Sofortmaßnahmen.',
            },
            {
              title: 'Deeskalationstraining',
              description: 'Professioneller Umgang mit Konfliktsituationen durch regelmäßige Schulungen.',
            },
            {
              title: 'Objektspezifische Einweisung',
              description: 'Gründliche Einarbeitung in die Besonderheiten jedes Einsatzortes.',
            },
            {
              title: 'Kontinuierliche Weiterbildung',
              description: 'Regelmäßige Schulungen zu aktuellen Themen und Herausforderungen.',
            },
          ].map((item, index) => (
            <div key={index} className="card">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-dark-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-dark-600">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-primary-50 border border-primary-100 rounded-2xl">
          <p className="text-dark-700 text-center">
            <strong className="text-dark-900">Hinweis:</strong> Nachweise zu Qualifikationen und Zertifizierungen stellen wir Ihnen auf Anfrage gerne zur Verfügung.
          </p>
        </div>
      </Section>

      {/* Trust */}
      <Section background="white">
        <TrustBadges />
      </Section>

      {/* Einsatzgebiete */}
      <Section background="light">
        <SectionHeader
          subtitle="Einsatzgebiet"
          title="Schnell vor Ort in der Rhein-Main-Region"
          description={`Von unserem Standort in ${siteConfig.city} aus erreichen wir alle Einsatzorte in der Region schnell und zuverlässig.`}
        />

        <div className="flex flex-wrap justify-center gap-3">
          {siteConfig.serviceAreas.map((area) => (
            <Link
              key={area}
              href={`/standorte/${area.toLowerCase().replace(/\s+/g, '-').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')}`}
              className="px-4 py-2 bg-white border border-gray-200 rounded-full text-dark-700 hover:text-primary-700 hover:border-primary-300 transition-colors shadow-sm"
            >
              {area}
            </Link>
          ))}
        </div>
      </Section>

      <CTASection
        title="Sicherheit beginnt mit einem Gespräch"
        description="Lassen Sie uns Ihre Anforderungen besprechen. Wir erstellen Ihnen ein individuelles Sicherheitskonzept."
        primaryCTA={{ text: 'Kostenlose Beratung anfragen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
