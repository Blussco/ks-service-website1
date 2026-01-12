import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { siteConfig, locations, securityServices, cleaningServices } from '@/config/site'
import { generatePageMetadata, generateBreadcrumbSchema, generateFAQSchema, generateLocalBusinessSchema } from '@/lib/seo'
import { locationContents } from '@/lib/location-content'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import FAQ from '@/components/ui/FAQ'
import ProcessSteps from '@/components/ui/ProcessSteps'
import TrustBadges from '@/components/ui/TrustBadges'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return locations.map((location) => ({
    slug: location.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const location = locations.find((l) => l.slug === slug)
  if (!location) return {}

  const isHQ = location.isHeadquarters

  return generatePageMetadata({
    title: `Sicherheitsdienst & Reinigung ${location.name}${isHQ ? ' – Firmensitz' : ''}`,
    description: `${siteConfig.companyName} in ${location.name}: Professioneller Sicherheitsdienst und Gebäudereinigung${isHQ ? ' – direkt von unserem Firmensitz' : ' in Ihrem Einsatzgebiet'}. Objektschutz, Büroreinigung und mehr.`,
    path: `/standorte/${location.slug}`,
  })
}

export default async function StandortPage({ params }: PageProps) {
  const { slug } = await params
  const location = locations.find((l) => l.slug === slug)
  if (!location) notFound()

  const content = locationContents[slug]
  if (!content) notFound()

  const breadcrumbs = [
    { name: 'Standorte', href: '/standorte' },
    { name: location.name },
  ]

  const processSteps = [
    {
      title: 'Anfrage & Beratung',
      description: 'Sie kontaktieren uns mit Ihrem Anliegen. Wir besprechen Ihre Anforderungen und klären alle Fragen.',
    },
    {
      title: 'Objektbesichtigung',
      description: 'Auf Wunsch besichtigen wir Ihr Objekt vor Ort, um die Gegebenheiten zu verstehen.',
    },
    {
      title: 'Individuelles Angebot',
      description: 'Sie erhalten ein maßgeschneidertes Angebot mit transparenter Preisgestaltung.',
    },
    {
      title: 'Personalauswahl',
      description: 'Wir wählen passende Mitarbeiter aus und weisen sie in die Besonderheiten Ihres Objekts ein.',
    },
    {
      title: 'Einsatzbeginn',
      description: 'Nach der Einarbeitung starten wir mit der vereinbarten Dienstleistung.',
    },
    {
      title: 'Laufende Betreuung',
      description: 'Ihr fester Ansprechpartner steht Ihnen für Fragen und Anpassungen zur Verfügung.',
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Startseite', url: '/' },
              { name: 'Standorte', url: '/standorte' },
              { name: location.name, url: `/standorte/${location.slug}` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateFAQSchema(content.faq)),
        }}
      />
      {location.isHeadquarters && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateLocalBusinessSchema()),
          }}
        />
      )}

      <Hero
        badge={location.isHeadquarters ? 'Unser Firmensitz' : `Einsatzgebiet ${location.region}`}
        title={`Sicherheitsdienst & Reinigung in ${location.name}`}
        description={content.intro}
        primaryCTA={{ text: 'Angebot für ' + location.name, href: '/kontakt' }}
        secondaryCTA={{ text: 'Leistungen ansehen', href: '#leistungen' }}
        size="small"
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Lokaler Kontext */}
      <Section background="light">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-dark-900 text-center mb-6">{siteConfig.companyName} in {location.name}</h2>
          <p className="text-lg text-dark-600 text-center leading-relaxed mb-8">
            {content.localContext}
          </p>

          {location.isHeadquarters && (
            <div className="p-6 bg-primary-100 border border-primary-200 rounded-2xl text-center">
              <p className="text-primary-700 font-medium">
                <strong>Firmensitz:</strong> Von {location.name} aus koordinieren wir alle Einsätze in der Rhein-Main-Region. Hier sind wir besonders schnell vor Ort.
              </p>
            </div>
          )}
        </div>
      </Section>

      {/* Typische Einsatzszenarien */}
      <Section background="white" id="leistungen">
        <SectionHeader
          subtitle="Einsatzszenarien"
          title={`Typische Aufgaben in ${location.name}`}
          description="Unsere Dienstleistungen passen wir an die lokalen Gegebenheiten und Anforderungen an."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-semibold text-dark-900 mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </span>
              Sicherheitsdienst
            </h3>
            <ul className="space-y-3">
              {content.securityScenarios.map((scenario, index) => (
                <li key={index} className="flex items-start gap-3 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <svg className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-dark-700">{scenario}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link href="/sicherheitsdienst" className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center gap-2">
                Alle Sicherheitsleistungen
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-dark-900 mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-accent-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-accent-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </span>
              Reinigung
            </h3>
            <ul className="space-y-3">
              {content.cleaningScenarios.map((scenario, index) => (
                <li key={index} className="flex items-start gap-3 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <svg className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-dark-700">{scenario}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link href="/reinigungsfirma" className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center gap-2">
                Alle Reinigungsleistungen
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Ablauf */}
      <Section background="light">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionHeader
              subtitle="Zusammenarbeit"
              title={`So läuft es ab in ${location.name}`}
              description="Von der ersten Anfrage bis zur laufenden Betreuung – wir begleiten Sie durch jeden Schritt."
              centered={false}
            />
          </div>
          <ProcessSteps steps={processSteps} />
        </div>
      </Section>

      {/* Trust */}
      <Section background="white">
        <TrustBadges />
      </Section>

      {/* FAQ */}
      <Section background="light">
        <SectionHeader
          subtitle="Häufige Fragen"
          title={`Fragen zu unseren Leistungen in ${location.name}`}
        />
        <div className="max-w-3xl mx-auto">
          <FAQ items={content.faq} />
        </div>
      </Section>

      {/* Verwandte Leistungen */}
      <Section background="primary">
        <SectionHeader
          subtitle="Unsere Leistungen"
          title="Sicherheit & Reinigung aus einer Hand"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...securityServices.slice(0, 2), ...cleaningServices.slice(0, 2)].map((service, index) => (
            <Link
              key={service.slug}
              href={index < 2 ? `/sicherheitsdienst/${service.slug}` : `/reinigung/${service.slug}`}
              className="card group bg-white"
            >
              <h3 className="font-semibold text-dark-900 group-hover:text-primary-700 transition-colors mb-2">
                {service.name}
              </h3>
              <p className="text-sm text-dark-600">{service.shortDescription}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Andere Standorte */}
      <Section background="white">
        <SectionHeader
          subtitle="Weitere Standorte"
          title="Auch in Ihrer Nähe aktiv"
        />

        <div className="flex flex-wrap justify-center gap-3">
          {locations
            .filter((l) => l.slug !== location.slug)
            .slice(0, 6)
            .map((loc) => (
              <Link
                key={loc.slug}
                href={`/standorte/${loc.slug}`}
                className="px-4 py-2 bg-gray-100 border border-gray-200 rounded-full text-dark-700 hover:text-primary-700 hover:border-primary-300 transition-colors"
              >
                {loc.name}
              </Link>
            ))}
          <Link
            href="/standorte"
            className="px-4 py-2 bg-primary-100 border border-primary-200 rounded-full text-primary-700 hover:bg-primary-200 transition-colors"
          >
            Alle Standorte →
          </Link>
        </div>
      </Section>

      <CTASection
        title={`Bereit für Sicherheit & Sauberkeit in ${location.name}?`}
        description="Kontaktieren Sie uns für ein unverbindliches Angebot. Wir freuen uns auf Ihre Anfrage."
        primaryCTA={{ text: 'Jetzt anfragen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
