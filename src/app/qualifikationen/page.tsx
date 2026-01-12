import { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/config/site'
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Qualifikationen & Zertifizierungen – Geprüfte Kompetenz',
  description: `Die ${siteConfig.companyName} verfügt über alle relevanten Qualifikationen für professionelle Sicherheitsdienstleistungen: §34a GewO, Brandschutzbeauftragter, Sicherheitsbeauftragter und Verkehrssicherung.`,
  path: '/qualifikationen',
})

const qualifications = [
  {
    title: 'Sachkundeprüfung nach §34a GewO (IHK)',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    description: 'Die Sachkundeprüfung nach §34a der Gewerbeordnung ist die gesetzliche Grundvoraussetzung für verantwortungsvolle Tätigkeiten im Bewachungsgewerbe. Sie wird von der Industrie- und Handelskammer (IHK) abgenommen und bestätigt fundierte Kenntnisse in den Bereichen Recht, Sicherheitstechnik und Umgang mit Menschen.',
    details: [
      'Rechtliche Grundlagen des Bewachungsgewerbes',
      'Strafrecht, Bürgerliches Recht und Strafprozessrecht',
      'Umgang mit Waffen und gefährlichen Gegenständen',
      'Unfallverhütungsvorschriften und Arbeitsschutz',
      'Deeskalationstechniken und Konfliktmanagement',
      'Grundlagen der Sicherheitstechnik',
    ],
    relevance: 'Diese Qualifikation berechtigt zu anspruchsvollen Sicherheitstätigkeiten wie Objektschutz, Ladendetektiv-Einsätzen, Türstehertätigkeiten sowie dem Schutz bei öffentlichen Veranstaltungen.',
  },
  {
    title: 'Brandschutzbeauftragter',
    subtitle: 'nach vfdb 12-09/01 und DGUV 205-003',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
    ),
    description: 'Die Ausbildung zum Brandschutzbeauftragten nach den Richtlinien der Vereinigung zur Förderung des Deutschen Brandschutzes (vfdb) und der DGUV 205-003 qualifiziert für die Wahrnehmung brandschutztechnischer Aufgaben in Unternehmen und bei Veranstaltungen.',
    details: [
      'Rechtliche Grundlagen des Brandschutzes',
      'Baulicher, anlagentechnischer und organisatorischer Brandschutz',
      'Brandursachen und Brandverhalten von Stoffen',
      'Brandbekämpfung und Evakuierungsplanung',
      'Zusammenarbeit mit Behörden und Feuerwehr',
      'Erstellung und Pflege von Brandschutzordnungen',
    ],
    relevance: 'Unsere Mitarbeiter können präventive Brandschutzmaßnahmen überwachen, Brandschutzbegehungen durchführen und im Ernstfall fachkundig reagieren – ein wichtiger Mehrwert für den Objektschutz.',
  },
  {
    title: 'Sicherheitsbeauftragter',
    subtitle: 'nach DGUV Vorschrift 1 & §22 SGB VII',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    description: 'Die Qualifikation zum Sicherheitsbeauftragten nach der DGUV Vorschrift 1 und §22 SGB VII befähigt zur Unterstützung des Arbeitgebers bei der Umsetzung von Arbeitsschutzmaßnahmen. Sicherheitsbeauftragte sind wichtige Multiplikatoren für sicheres Arbeiten.',
    details: [
      'Aufgaben und Stellung des Sicherheitsbeauftragten',
      'Gefährdungsbeurteilung und Risikobewertung',
      'Unfallverhütungsvorschriften und deren Umsetzung',
      'Persönliche Schutzausrüstung (PSA)',
      'Erste Hilfe und Notfallmanagement',
      'Dokumentation und Meldepflichten',
    ],
    relevance: 'Diese Qualifikation gewährleistet, dass unsere Mitarbeiter nicht nur für die Sicherheit des Objekts, sondern auch für die Arbeitssicherheit aller Beteiligten sensibilisiert sind.',
  },
  {
    title: 'Verkehrssicherung',
    subtitle: 'nach MVAS 99 / RSA 21',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    description: 'Die Schulung nach dem Merkblatt über Rahmenbedingungen für erforderliche Fachkenntnisse zur Verkehrssicherung (MVAS 99) und den Richtlinien für die Sicherung von Arbeitsstellen (RSA 21) qualifiziert für die Absicherung von Arbeitsstellen an Straßen.',
    details: [
      'Rechtliche Grundlagen der Verkehrssicherung',
      'Regelwerke: RSA, ASR, MVAS, ZTV-SA',
      'Planung und Durchführung von Absicherungsmaßnahmen',
      'Verkehrszeichen und Verkehrseinrichtungen',
      'Sicherung bei Tag und Nacht',
      'Besondere Einsatzsituationen und Gefahrenbereiche',
    ],
    relevance: 'Diese Qualifikation ermöglicht uns, bei Veranstaltungen, Baustellen oder anderen Anlässen die Verkehrssicherung fachgerecht zu übernehmen und Personen sowie den Verkehr zu schützen.',
  },
]

export default function QualifikationenPage() {
  const breadcrumbs = [{ name: 'Qualifikationen' }]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Startseite', url: '/' },
              { name: 'Qualifikationen', url: '/qualifikationen' },
            ])
          ),
        }}
      />

      <Hero
        badge="Geprüfte Kompetenz"
        title="Unsere Qualifikationen & Zertifizierungen"
        description={`Vertrauen basiert auf nachweisbarer Kompetenz. Die ${siteConfig.companyName} verfügt über alle relevanten Qualifikationen für professionelle Sicherheitsdienstleistungen – geprüft und zertifiziert.`}
        primaryCTA={{ text: 'Kontakt aufnehmen', href: '/kontakt' }}
        size="small"
        centered
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Einleitung */}
      <Section background="light">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-dark-900 mb-6">Qualität, die Sie sehen können</h2>
          <div className="space-y-4 text-lg text-dark-600">
            <p>
              Im Sicherheitsgewerbe ist Fachwissen keine Option, sondern Voraussetzung. Deshalb legen wir bei der {siteConfig.companyName} größten Wert auf die kontinuierliche Qualifikation unserer Mitarbeiter.
            </p>
            <p>
              Alle nachfolgend aufgeführten Zertifizierungen wurden durch anerkannte Prüfstellen wie die IHK oder nach den Vorgaben der Deutschen Gesetzlichen Unfallversicherung (DGUV) erworben. Auf Wunsch stellen wir Ihnen entsprechende Nachweise gerne zur Verfügung.
            </p>
          </div>
        </div>
      </Section>

      {/* Qualifikationen im Detail */}
      <Section background="white">
        <SectionHeader
          subtitle="Zertifizierungen"
          title="Unsere Qualifikationen im Detail"
          description="Jede Qualifikation hat ihren Zweck – und trägt dazu bei, dass wir unsere Aufgaben professionell und rechtssicher erfüllen können."
        />

        <div className="space-y-12">
          {qualifications.map((qual, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden"
            >
              <div className="p-6 md:p-8 lg:p-10">
                <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-primary-100 flex items-center justify-center text-primary-700">
                      {qual.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-semibold text-dark-900 mb-1">
                      {qual.title}
                    </h3>
                    {qual.subtitle && (
                      <p className="text-primary-600 font-medium mb-4">{qual.subtitle}</p>
                    )}
                    
                    <p className="text-dark-600 mb-6 leading-relaxed">
                      {qual.description}
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Inhalte */}
                      <div>
                        <h4 className="font-semibold text-dark-900 mb-3 text-sm uppercase tracking-wider">
                          Inhalte der Qualifikation
                        </h4>
                        <ul className="space-y-2">
                          {qual.details.map((detail, detailIndex) => (
                            <li key={detailIndex} className="flex items-start gap-2 text-sm text-dark-600">
                              <svg className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Relevanz */}
                      <div className="bg-primary-50 border border-primary-100 rounded-xl p-5">
                        <h4 className="font-semibold text-dark-900 mb-3 text-sm uppercase tracking-wider">
                          Das bedeutet für Sie
                        </h4>
                        <p className="text-sm text-dark-700 leading-relaxed">
                          {qual.relevance}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Weiterbildung */}
      <Section background="primary">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader
              subtitle="Kontinuierliche Entwicklung"
              title="Weiterbildung als Standard"
              description="Qualifikationen sind kein einmaliger Meilenstein, sondern der Beginn eines kontinuierlichen Lernprozesses."
              centered={false}
            />
            <div className="space-y-4 text-dark-700">
              <p>
                Die Anforderungen im Sicherheitsgewerbe verändern sich ständig – neue Vorschriften, veränderte Bedrohungslagen, technische Entwicklungen. Deshalb investieren wir kontinuierlich in die Weiterbildung unserer Mitarbeiter.
              </p>
              <p>
                Regelmäßige Auffrischungskurse, interne Schulungen und die Teilnahme an Fachseminaren stellen sicher, dass unser Team stets auf dem neuesten Stand ist.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Regelmäßige Schulungen', value: 'Jährlich' },
              { label: 'Erste-Hilfe-Auffrischung', value: 'Alle 2 Jahre' },
              { label: 'Brandschutzübungen', value: 'Regelmäßig' },
              { label: 'Interne Trainings', value: 'Laufend' },
            ].map((item, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-5 text-center shadow-sm">
                <div className="text-2xl font-bold text-primary-700 mb-1">{item.value}</div>
                <p className="text-sm text-dark-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Nachweise */}
      <Section background="light">
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeader
            subtitle="Transparenz"
            title="Nachweise auf Anfrage"
            description="Vertrauen ist gut, Nachweise sind besser. Wir stellen Ihnen gerne entsprechende Zertifikate und Qualifikationsnachweise zur Verfügung."
          />
          
          <p className="text-dark-600 mb-8">
            Im Rahmen von Ausschreibungen, Auftragsvergaben oder einfach zu Ihrer eigenen Sicherheit können wir alle aufgeführten Qualifikationen dokumentiert nachweisen. Sprechen Sie uns an – wir sind transparent.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/kontakt" className="btn-primary">
              Nachweise anfordern
            </Link>
            <Link href="/ueber-uns" className="btn-secondary">
              Mehr über uns erfahren
            </Link>
          </div>
        </div>
      </Section>

      <CTASection
        title="Qualifizierte Sicherheit für Ihr Unternehmen"
        description="Profitieren Sie von unserem Fachwissen. Kontaktieren Sie uns für ein unverbindliches Beratungsgespräch."
        primaryCTA={{ text: 'Jetzt anfragen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
