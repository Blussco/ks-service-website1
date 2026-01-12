import { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/config/site'
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import TrustBadges from '@/components/ui/TrustBadges'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Über uns – Ihr Partner für Sicherheit & Reinigung',
  description: `Lernen Sie die ${siteConfig.companyName} kennen: Inhabergeführtes Unternehmen aus ${siteConfig.city} mit Fokus auf Qualität, Zuverlässigkeit und persönlichen Service.`,
  path: '/ueber-uns',
})

export default function UeberUnsPage() {
  const breadcrumbs = [{ name: 'Über uns' }]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Startseite', url: '/' },
              { name: 'Über uns', url: '/ueber-uns' },
            ])
          ),
        }}
      />

      <Hero
        badge="Über uns"
        title="Zuverlässigkeit hat einen Namen"
        description={`Die ${siteConfig.companyName} ist Ihr inhabergeführter Dienstleister für Sicherheit und Reinigung in ${siteConfig.city} und der gesamten Rhein-Main-Region. Persönlich, professionell und stets an Ihrer Seite.`}
        primaryCTA={{ text: 'Kontakt aufnehmen', href: '/kontakt' }}
        size="small"
        centered
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Philosophie */}
      <Section background="light">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-dark-900 mb-6">Unsere Philosophie</h2>
          <div className="space-y-6 text-lg text-dark-600">
            <p>
              Als inhabergeführtes Unternehmen stehen wir für persönlichen Service und kurze Entscheidungswege. Bei uns haben Sie stets einen direkten Ansprechpartner, der Ihr Anliegen kennt und sich um Ihre Bedürfnisse kümmert.
            </p>
            <p>
              Wir glauben daran, dass gute Dienstleistungen auf Vertrauen basieren. Dieses Vertrauen verdienen wir uns durch Zuverlässigkeit, Qualität und offene Kommunikation – Tag für Tag, bei jedem Einsatz.
            </p>
          </div>
        </div>
      </Section>

      {/* Werte */}
      <Section background="white">
        <SectionHeader
          subtitle="Unsere Werte"
          title="Wofür wir stehen"
          description="Diese Grundsätze leiten unser tägliches Handeln und prägen die Zusammenarbeit mit unseren Kunden."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: '🎯',
              title: 'Zuverlässigkeit',
              description: 'Auf uns können Sie sich verlassen. Wir halten, was wir versprechen – termingerecht und in gleichbleibender Qualität.',
            },
            {
              icon: '👥',
              title: 'Persönlicher Service',
              description: 'Kurze Wege, schnelle Entscheidungen und ein Ansprechpartner, der Ihr Projekt kennt.',
            },
            {
              icon: '🔒',
              title: 'Diskretion',
              description: 'Wir arbeiten diskret und respektieren die Vertraulichkeit Ihrer Geschäftstätigkeit.',
            },
            {
              icon: '📈',
              title: 'Kontinuierliche Verbesserung',
              description: 'Wir hinterfragen unsere Prozesse und entwickeln uns stetig weiter.',
            },
          ].map((value, index) => (
            <div key={index} className="card text-center">
              <div className="text-4xl mb-4">{value.icon}</div>
              <h3 className="font-semibold text-dark-900 mb-2">{value.title}</h3>
              <p className="text-sm text-dark-600">{value.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Team & Qualifikation */}
      <Section background="light">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionHeader
              subtitle="Unser Team"
              title="Geschultes Personal für Ihre Anforderungen"
              centered={false}
            />
            <div className="space-y-4 text-dark-600">
              <p>
                Unsere Mitarbeiter sind das Herzstück unseres Unternehmens. Wir legen großen Wert auf sorgfältige Personalauswahl, umfassende Einarbeitung und kontinuierliche Weiterbildung.
              </p>
              <p>
                Im Sicherheitsbereich verfügen alle Mitarbeiter über die erforderlichen Qualifikationen gemäß § 34a GewO. Zusätzlich bieten wir interne Schulungen zu Themen wie Deeskalation, Erste Hilfe und Brandschutz an.
              </p>
              <p>
                Unsere Reinigungskräfte werden in effizienten Reinigungsmethoden und im Umgang mit verschiedenen Oberflächen und Materialien geschult. Hygienestandards und der verantwortungsvolle Einsatz von Reinigungsmitteln sind zentrale Bestandteile unserer Ausbildung.
              </p>
            </div>
            <div className="mt-6">
              <Link href="/qualifikationen" className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center gap-2">
                Alle Qualifikationen ansehen
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-dark-900 mb-4">Qualifikationen & Standards</h3>
            {[
              {
                title: 'Sicherheitspersonal',
                items: ['Sachkundeprüfung § 34a GewO', 'Erste-Hilfe-Ausbildung', 'Brandschutzhelfer', 'Deeskalationstraining'],
              },
              {
                title: 'Reinigungspersonal',
                items: ['Fachgerechte Reinigungsschulungen', 'Hygiene- und Arbeitsschutz', 'Umgang mit Spezialgeräten', 'Objektspezifische Einweisung'],
              },
            ].map((category, index) => (
              <div key={index} className="card">
                <h4 className="font-semibold text-dark-900 mb-3">{category.title}</h4>
                <ul className="space-y-2">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-dark-600">
                      <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="p-4 bg-primary-50 border border-primary-100 rounded-lg">
              <p className="text-sm text-dark-600">
                <strong className="text-dark-900">Hinweis:</strong> Nachweise zu Qualifikationen und Zertifizierungen stellen wir Ihnen auf Anfrage gerne zur Verfügung.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Qualität */}
      <Section background="primary">
        <SectionHeader
          subtitle="Qualitätsmanagement"
          title="Gleichbleibend hohe Standards"
          description="Qualität ist kein Zufall, sondern das Ergebnis systematischer Arbeit. So stellen wir sicher, dass Sie stets den Service erhalten, den Sie erwarten."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Dokumentation',
              description: 'Alle Einsätze werden dokumentiert. So behalten Sie und wir den Überblick über durchgeführte Arbeiten.',
            },
            {
              title: 'Qualitätskontrollen',
              description: 'Regelmäßige Kontrollen durch die Objektleitung stellen die Einhaltung unserer Standards sicher.',
            },
            {
              title: 'Feedback-Kultur',
              description: 'Wir nehmen Ihr Feedback ernst und nutzen es zur kontinuierlichen Verbesserung unserer Leistungen.',
            },
          ].map((item, index) => (
            <div key={index} className="card bg-white">
              <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-primary-700 mb-4">
                <span className="font-bold text-xl">{index + 1}</span>
              </div>
              <h3 className="font-semibold text-dark-900 mb-2">{item.title}</h3>
              <p className="text-dark-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Trust Badges */}
      <Section background="white">
        <TrustBadges />
      </Section>

      {/* Regional */}
      <Section background="light">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-dark-900 mb-6">Regional verwurzelt</h2>
          <div className="space-y-4 text-lg text-dark-600">
            <p>
              Mit unserem Firmensitz in {siteConfig.city} sind wir fest in der Rhein-Main-Region verankert. Wir kennen die Region, ihre Besonderheiten und die Anforderungen der hier ansässigen Unternehmen.
            </p>
            <p>
              Diese Nähe ermöglicht uns kurze Anfahrtswege, schnelle Reaktionszeiten und eine enge Verbindung zu unseren Kunden. Wir sind nicht nur Dienstleister, sondern Partner aus der Region für die Region.
            </p>
          </div>
        </div>
      </Section>

      <CTASection
        title="Lernen Sie uns kennen"
        description="Wir freuen uns darauf, Ihnen persönlich vorzustellen, wie wir Sie unterstützen können."
        primaryCTA={{ text: 'Kontakt aufnehmen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
