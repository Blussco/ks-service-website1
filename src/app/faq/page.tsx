import { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/config/site'
import { generatePageMetadata, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import FAQ from '@/components/ui/FAQ'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Häufige Fragen (FAQ) – Sicherheit & Reinigung',
  description: `Antworten auf häufige Fragen zu Sicherheitsdienst und Reinigung der ${siteConfig.companyName}: Leistungen, Ablauf, Qualifikationen und mehr.`,
  path: '/faq',
})

const generalFaqs = [
  {
    question: 'Welche Dienstleistungen bietet die KS Service GmbH an?',
    answer: 'Wir bieten professionelle Sicherheitsdienstleistungen (Objektschutz, Veranstaltungssicherheit, Empfangsdienst, Streifendienst) und Reinigungsdienstleistungen (Unterhaltsreinigung, Büroreinigung, Fensterreinigung, Grundreinigung) aus einer Hand. So haben Sie einen Ansprechpartner für beide Bereiche.',
  },
  {
    question: 'In welcher Region sind Sie tätig?',
    answer: `Unser Firmensitz befindet sich in ${siteConfig.city}. Von hier aus betreuen wir Kunden in der gesamten Rhein-Main-Region, darunter Frankfurt, Wiesbaden, Mainz, Darmstadt, Offenbach und viele weitere Städte.`,
  },
  {
    question: 'Wie schnell können Sie einen Einsatz starten?',
    answer: 'Das hängt von der Art des Auftrags ab. Bei regelmäßigen Dienstleistungen planen wir gemeinsam einen sinnvollen Starttermin. Bei dringenden Anfragen können wir oft kurzfristig reagieren. Für Sicherheitseinsätze sind wir 24/7 erreichbar.',
  },
  {
    question: 'Wie läuft eine Zusammenarbeit ab?',
    answer: 'Nach Ihrer Anfrage besprechen wir Ihre Anforderungen, besichtigen auf Wunsch Ihr Objekt und erstellen ein individuelles Angebot. Nach Beauftragung wählen wir passendes Personal aus, führen eine Einweisung durch und starten den Einsatz. Ein fester Ansprechpartner begleitet Sie während der gesamten Zusammenarbeit.',
  },
  {
    question: 'Kann ich auch nur eine Dienstleistung buchen?',
    answer: 'Selbstverständlich. Sie können Sicherheit und Reinigung kombinieren oder nur eine der beiden Leistungen in Anspruch nehmen. Wir passen unser Angebot an Ihre Bedürfnisse an.',
  },
]

const securityFaqs = [
  {
    question: 'Sind Ihre Sicherheitsmitarbeiter qualifiziert?',
    answer: 'Ja, alle unsere Sicherheitsmitarbeiter verfügen über die erforderliche Sachkundeprüfung gemäß § 34a GewO. Zusätzlich werden sie in Erster Hilfe, Brandschutz und Deeskalation geschult. Nachweise stellen wir auf Anfrage zur Verfügung.',
  },
  {
    question: 'Bieten Sie 24/7-Sicherheitsdienste an?',
    answer: 'Ja, wir bieten Rund-um-die-Uhr-Bewachung und sind auch für Notfälle jederzeit erreichbar. Sprechen Sie uns auf Ihre spezifischen Anforderungen an.',
  },
  {
    question: 'Was kostet ein Sicherheitsdienst?',
    answer: 'Die Kosten hängen von verschiedenen Faktoren ab: Art der Dienstleistung, Einsatzdauer, Anzahl der Mitarbeiter und spezifische Anforderungen. Wir erstellen Ihnen gerne ein individuelles Angebot.',
  },
  {
    question: 'Können Sie auch kurzfristig Sicherheitspersonal stellen?',
    answer: 'In vielen Fällen können wir auch kurzfristige Anfragen bedienen. Je früher Sie uns kontaktieren, desto besser können wir planen – aber sprechen Sie uns auch bei dringenden Anliegen an.',
  },
  {
    question: 'Wie wird die Qualität der Sicherheitsleistungen sichergestellt?',
    answer: 'Durch regelmäßige Kontrollen, dokumentierte Prozesse und einen festen Ansprechpartner für jeden Kunden. Unsere Mitarbeiter arbeiten nach klaren Dienstanweisungen und werden regelmäßig weitergebildet.',
  },
]

const cleaningFaqs = [
  {
    question: 'Wie oft erfolgt die Unterhaltsreinigung?',
    answer: 'Die Reinigungsintervalle passen wir an Ihre Bedürfnisse an: täglich, mehrmals wöchentlich, wöchentlich oder nach individuellem Plan. Gemeinsam finden wir die optimale Lösung für Ihr Objekt.',
  },
  {
    question: 'Zu welchen Zeiten reinigen Sie?',
    answer: 'Wir reinigen zu Zeiten, die Ihren Betriebsablauf nicht stören – auf Wunsch am frühen Morgen, am Abend oder am Wochenende. Die Reinigungszeiten legen wir gemeinsam fest.',
  },
  {
    question: 'Welche Reinigungsmittel verwenden Sie?',
    answer: 'Wir setzen auf hochwertige, möglichst umweltverträgliche Reinigungsmittel. Bei besonderen Anforderungen (Allergien, spezielle Oberflächen) passen wir unsere Produkte entsprechend an.',
  },
  {
    question: 'Bringen Sie alle Reinigungsmittel und -geräte mit?',
    answer: 'In der Regel bringen wir alle notwendigen Reinigungsmittel und Geräte mit. Bei größeren Objekten kann auch eine Vor-Ort-Lagerung sinnvoll sein – das besprechen wir individuell.',
  },
  {
    question: 'Was ist, wenn ich mit der Reinigung nicht zufrieden bin?',
    answer: 'Ihre Zufriedenheit ist unser Ziel. Bei Beanstandungen sprechen Sie Ihren Ansprechpartner an – wir reagieren schnell und unkompliziert. Regelmäßige Qualitätskontrollen helfen uns, Probleme frühzeitig zu erkennen.',
  },
]

const localFaqs = [
  {
    question: 'Warum sollte ich einen regionalen Anbieter wählen?',
    answer: 'Ein regionaler Anbieter wie wir kennt die Region und ihre Besonderheiten. Kurze Anfahrtswege ermöglichen schnelle Reaktionszeiten und flexible Einsätze. Außerdem profitieren Sie von persönlichem Service und kurzen Entscheidungswegen.',
  },
  {
    question: 'Betreuen Sie auch Städte außerhalb der aufgeführten Standorte?',
    answer: 'Möglicherweise ja. Die aufgeführten Städte sind unsere Kerngebiete, aber wir prüfen gerne, ob wir auch in anderen Orten für Sie tätig werden können. Kontaktieren Sie uns mit Ihrer Anfrage.',
  },
  {
    question: 'Wie lange brauchen Sie zu meinem Standort?',
    answer: 'Das hängt vom Einsatzort ab. Von unserem Standort in Flörsheim am Main erreichen wir die meisten Orte in der Rhein-Main-Region in 20-45 Minuten. Bei dringenden Sicherheitseinsätzen sind wir entsprechend schneller vor Ort.',
  },
]

const allFaqs = [...generalFaqs, ...securityFaqs, ...cleaningFaqs, ...localFaqs]

export default function FAQPage() {
  const breadcrumbs = [{ name: 'FAQ' }]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Startseite', url: '/' },
              { name: 'FAQ', url: '/faq' },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateFAQSchema(allFaqs)),
        }}
      />

      <Hero
        badge="Häufige Fragen"
        title="Antworten auf Ihre Fragen"
        description="Hier finden Sie Antworten auf die häufigsten Fragen zu unseren Sicherheits- und Reinigungsdienstleistungen. Ihre Frage ist nicht dabei? Kontaktieren Sie uns!"
        primaryCTA={{ text: 'Kontakt', href: '/kontakt' }}
        size="small"
        centered
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Allgemeine Fragen */}
      <Section background="light">
        <SectionHeader
          subtitle="Allgemein"
          title="Grundlegende Fragen"
        />
        <div className="max-w-3xl mx-auto">
          <FAQ items={generalFaqs} />
        </div>
      </Section>

      {/* Sicherheit */}
      <Section background="white">
        <SectionHeader
          subtitle="Sicherheitsdienst"
          title="Fragen zum Sicherheitsdienst"
        />
        <div className="max-w-3xl mx-auto">
          <FAQ items={securityFaqs} />
        </div>
        <div className="text-center mt-8">
          <Link href="/sicherheitsdienst" className="text-accent-400 hover:text-accent-300 font-medium">
            Mehr über unseren Sicherheitsdienst →
          </Link>
        </div>
      </Section>

      {/* Reinigung */}
      <Section background="light">
        <SectionHeader
          subtitle="Reinigung"
          title="Fragen zur Gebäudereinigung"
        />
        <div className="max-w-3xl mx-auto">
          <FAQ items={cleaningFaqs} />
        </div>
        <div className="text-center mt-8">
          <Link href="/reinigungsfirma" className="text-accent-400 hover:text-accent-300 font-medium">
            Mehr über unsere Reinigungsleistungen →
          </Link>
        </div>
      </Section>

      {/* Regional */}
      <Section background="white">
        <SectionHeader
          subtitle="Regional"
          title="Fragen zu Einsatzgebieten"
        />
        <div className="max-w-3xl mx-auto">
          <FAQ items={localFaqs} />
        </div>
        <div className="text-center mt-8">
          <Link href="/standorte" className="text-accent-400 hover:text-accent-300 font-medium">
            Unsere Standorte ansehen →
          </Link>
        </div>
      </Section>

      <CTASection
        title="Ihre Frage nicht gefunden?"
        description="Kontaktieren Sie uns – wir beantworten Ihre Fragen gerne persönlich."
        primaryCTA={{ text: 'Jetzt Kontakt aufnehmen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
