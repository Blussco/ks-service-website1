import { Metadata } from 'next'
import { siteConfig } from '@/config/site'
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import TestimonialCard from '@/components/ui/TestimonialCard'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Referenzen – Kundenprojekte & Erfahrungen',
  description: `Referenzen und Kundenstimmen zur ${siteConfig.companyName}: Erfahren Sie, wie wir Unternehmen in der Rhein-Main-Region mit Sicherheit und Reinigung unterstützen.`,
  path: '/referenzen',
})

export default function ReferenzenPage() {
  const breadcrumbs = [{ name: 'Referenzen' }]

  // Platzhalter-Referenzen (können später durch echte ersetzt werden)
  const caseStudies = [
    {
      category: 'Objektschutz',
      title: 'Bewachung eines Logistikzentrums',
      challenge: 'Ein Logistikunternehmen im Rhein-Main-Gebiet benötigte 24/7-Bewachung für ein großes Lager- und Umschlagzentrum mit mehreren Zugängen.',
      solution: 'Wir implementierten ein kombiniertes Konzept aus stationärer Bewachung am Haupteingang und regelmäßigen Streifengängen über das gesamte Gelände.',
      result: 'Lückenlose Überwachung, deutliche Reduzierung von Vorfällen und eine reibungslose Integration in den Logistikbetrieb.',
    },
    {
      category: 'Büroreinigung',
      title: 'Unterhaltsreinigung für Bürokomplex',
      challenge: 'Ein mittelständisches Unternehmen mit mehreren hundert Mitarbeitern suchte nach einem zuverlässigen Partner für die tägliche Reinigung seiner Büroflächen.',
      solution: 'Tägliche Reinigung außerhalb der Kernarbeitszeiten mit festem Reinigungsteam und wöchentlicher Intensivreinigung der Sanitäranlagen.',
      result: 'Konstant saubere Arbeitsumgebung, positive Rückmeldungen der Mitarbeiter und deutlich weniger krankheitsbedingte Ausfälle.',
    },
    {
      category: 'Veranstaltungssicherheit',
      title: 'Sicherheit bei Firmenveranstaltung',
      challenge: 'Ein Unternehmen plante eine große Jubiläumsfeier mit mehreren hundert Gästen und benötigte professionelle Sicherheit.',
      solution: 'Wir stellten ein erfahrenes Team für Einlasskontrolle, Garderobensicherheit und diskrete Präsenz während der Veranstaltung.',
      result: 'Reibungsloser Ablauf, professioneller Empfang der Gäste und ein sicheres Umfeld für eine gelungene Feier.',
    },
    {
      category: 'Grundreinigung',
      title: 'Baufeinreinigung vor Bezug',
      challenge: 'Nach Abschluss umfangreicher Renovierungsarbeiten musste ein Bürogebäude vor dem Einzug der Mieter gründlich gereinigt werden.',
      solution: 'Umfassende Baufeinreinigung inklusive Fensterreinigung, Bodenreinigung und Entfernung aller Bau-Rückstände.',
      result: 'Bezugsfertige Räumlichkeiten, zufriedene Mieter und pünktliche Übergabe gemäß Zeitplan.',
    },
  ]

  const testimonials = [
    {
      quote: 'Die Zusammenarbeit ist geprägt von Zuverlässigkeit und unkomplizierter Kommunikation. Unser fester Ansprechpartner reagiert schnell und Sonderwünsche werden problemlos umgesetzt.',
      author: 'Platzhalter Name',
      role: 'Geschäftsführung',
      company: 'Unternehmen aus der Logistikbranche',
    },
    {
      quote: 'Das Reinigungsteam arbeitet gründlich und diskret. Besonders schätzen wir, dass wir immer das gleiche Team haben – so kennen die Mitarbeiter unsere Räumlichkeiten genau.',
      author: 'Platzhalter Name',
      role: 'Office Management',
      company: 'Dienstleistungsunternehmen',
    },
    {
      quote: 'Bei unserer Firmenfeier hat das Sicherheitsteam professionell und freundlich agiert. Die Gäste haben sich willkommen und gleichzeitig sicher gefühlt.',
      author: 'Platzhalter Name',
      role: 'Veranstaltungsorganisation',
      company: 'Mittelständisches Unternehmen',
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
              { name: 'Referenzen', url: '/referenzen' },
            ])
          ),
        }}
      />

      <Hero
        badge="Referenzen"
        title="Erfolgsgeschichten aus der Praxis"
        description="Erfahren Sie, wie wir Unternehmen in der Rhein-Main-Region mit professionellen Sicherheits- und Reinigungsdienstleistungen unterstützen."
        primaryCTA={{ text: 'Jetzt anfragen', href: '/kontakt' }}
        size="small"
        centered
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Hinweis */}
      <Section background="light">
        <div className="max-w-3xl mx-auto text-center">
          <div className="p-6 bg-white border border-gray-200 rounded-2xl">
            <p className="text-dark-600">
              <strong className="text-dark-900">Hinweis:</strong> Aus Gründen der Vertraulichkeit nennen wir an dieser Stelle keine konkreten Kundennamen. Die folgenden Beispiele zeigen typische Projektsituationen. Detaillierte Referenzen stellen wir Ihnen auf Anfrage gerne persönlich vor.
            </p>
          </div>
        </div>
      </Section>

      {/* Case Studies */}
      <Section background="white">
        <SectionHeader
          subtitle="Projektbeispiele"
          title="So unterstützen wir unsere Kunden"
          description="Einblicke in typische Projekte aus den Bereichen Sicherheit und Reinigung."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <div key={index} className="card">
              <div className="inline-block px-3 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full mb-4">
                {study.category}
              </div>
              <h3 className="text-xl font-semibold text-dark-900 mb-4">{study.title}</h3>
              
              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="font-medium text-dark-700 mb-1">Herausforderung:</h4>
                  <p className="text-dark-600">{study.challenge}</p>
                </div>
                <div>
                  <h4 className="font-medium text-dark-700 mb-1">Lösung:</h4>
                  <p className="text-dark-600">{study.solution}</p>
                </div>
                <div>
                  <h4 className="font-medium text-dark-700 mb-1">Ergebnis:</h4>
                  <p className="text-dark-600">{study.result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section background="light">
        <SectionHeader
          subtitle="Kundenstimmen"
          title="Was unsere Kunden sagen"
          description="Feedback von Unternehmen, die mit uns zusammenarbeiten."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              author={testimonial.author}
              role={testimonial.role}
              company={testimonial.company}
            />
          ))}
        </div>

        <div className="mt-8 p-4 bg-white border border-gray-200 rounded-lg text-center">
          <p className="text-sm text-dark-600">
            Die Kundenstimmen sind Platzhalter und werden durch echte Bewertungen ersetzt, sobald diese vorliegen.
          </p>
        </div>
      </Section>

      {/* Branchen */}
      <Section background="primary">
        <SectionHeader
          subtitle="Branchen"
          title="Erfahrung in vielen Bereichen"
          description="Wir betreuen Kunden aus unterschiedlichsten Branchen und kennen die jeweiligen Anforderungen."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            'Logistik & Transport',
            'Büro & Verwaltung',
            'Einzelhandel',
            'Gastronomie & Hotel',
            'Industrie & Produktion',
            'Gesundheitswesen',
            'Bildungseinrichtungen',
            'Öffentliche Einrichtungen',
          ].map((branche, index) => (
            <div key={index} className="p-4 bg-white border border-gray-200 rounded-lg text-center">
              <span className="text-dark-700 font-medium">{branche}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Logos Platzhalter */}
      <Section background="white">
        <SectionHeader
          subtitle="Vertrauen"
          title="Unternehmen, die uns vertrauen"
        />

        <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="aspect-[3/2] bg-gray-100 border border-gray-200 rounded-lg flex items-center justify-center"
            >
              <span className="text-dark-600 text-sm">Logo {i}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-dark-600">
            Platzhalter für Kundenlogos – werden nach Freigabe durch die jeweiligen Kunden ergänzt.
          </p>
        </div>
      </Section>

      <CTASection
        title="Werden Sie unsere nächste Erfolgsgeschichte"
        description="Kontaktieren Sie uns für ein unverbindliches Gespräch über Ihre Anforderungen."
        primaryCTA={{ text: 'Jetzt anfragen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
