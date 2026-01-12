import { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/config/site'
import { generatePageMetadata, generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Unterhaltsreinigung Flörsheim & Rhein-Main',
  description: `Professionelle Unterhaltsreinigung der ${siteConfig.companyName}: Regelmäßige Reinigung für dauerhaft saubere Räumlichkeiten in der Rhein-Main-Region.`,
  path: '/reinigung/unterhaltsreinigung',
})

export default function UnterhaltsreinigungPage() {
  const breadcrumbs = [
    { name: 'Leistungen', href: '/leistungen' },
    { name: 'Reinigung', href: '/reinigungsfirma' },
    { name: 'Unterhaltsreinigung' },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: 'Unterhaltsreinigung',
              description: 'Regelmäßige Reinigung für dauerhaft saubere Räumlichkeiten in Büros, Gewerbe und öffentlichen Einrichtungen.',
              url: '/reinigung/unterhaltsreinigung',
              category: 'cleaning',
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
              { name: 'Reinigung', url: '/reinigungsfirma' },
              { name: 'Unterhaltsreinigung', url: '/reinigung/unterhaltsreinigung' },
            ])
          ),
        }}
      />

      <Hero
        badge="Gebäudereinigung"
        title="Unterhaltsreinigung – Regelmäßig sauber, dauerhaft gepflegt"
        description="Die regelmäßige Unterhaltsreinigung sorgt für konstante Sauberkeit und ein hygienisches Arbeitsumfeld. Wir reinigen nach Ihrem Zeitplan – täglich, wöchentlich oder nach Bedarf."
        primaryCTA={{ text: 'Unterhaltsreinigung anfragen', href: '/kontakt' }}
        size="small"
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      <Section background="light">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-dark-900 mb-6">Zuverlässige Reinigung für Ihren Alltag</h2>
            <div className="space-y-4 text-dark-600">
              <p>
                Die Unterhaltsreinigung bildet das Fundament unserer Reinigungsdienstleistungen. Sie umfasst alle regelmäßig wiederkehrenden Reinigungsarbeiten, die notwendig sind, um Ihre Räumlichkeiten dauerhaft in einem gepflegten Zustand zu halten.
              </p>
              <p>
                Unser Reinigungsteam arbeitet nach einem individuell auf Ihre Bedürfnisse abgestimmten Reinigungsplan. Ob tägliche, wöchentliche oder monatliche Reinigung – wir passen uns Ihrem Rhythmus an.
              </p>
              <p>
                Die Reinigung erfolgt diskret und zu Zeiten, die Ihren Betriebsablauf nicht stören. Auf Wunsch reinigen wir auch nachts, am frühen Morgen oder am Wochenende.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-dark-900 mb-4">Leistungen der Unterhaltsreinigung</h3>
            {[
              'Reinigung von Böden (Saugen, Wischen, Kehren)',
              'Staubwischen aller Oberflächen',
              'Entleerung und Reinigung von Papierkörben',
              'Reinigung von Sanitäranlagen',
              'Auffüllen von Verbrauchsmaterialien',
              'Reinigung von Küchen und Teeküchen',
              'Pflege von Eingangsbereichen',
              'Reinigung von Treppenhaus und Aufzug',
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
          subtitle="Reinigungsintervalle"
          title="Flexibel nach Ihrem Bedarf"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Täglich',
              description: 'Für stark frequentierte Bereiche wie Eingangszonen, Sanitäranlagen und Gemeinschaftsflächen.',
            },
            {
              title: 'Mehrmals wöchentlich',
              description: 'Ideal für Büroflächen mit normaler Nutzung. Ein guter Kompromiss aus Sauberkeit und Kosten.',
            },
            {
              title: 'Wöchentlich/Monatlich',
              description: 'Für weniger genutzte Bereiche oder als Ergänzung zur eigenen Grundreinigung.',
            },
          ].map((item, index) => (
            <div key={index} className="card text-center">
              <h3 className="text-xl font-semibold text-dark-900 mb-3">{item.title}</h3>
              <p className="text-dark-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="light">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-dark-900 mb-6">Qualität, die Sie sehen</h2>
          <p className="text-lg text-dark-600 mb-8">
            Regelmäßige Qualitätskontrollen und ein fester Ansprechpartner stellen sicher, dass unsere Arbeit Ihren Erwartungen entspricht. Sollte einmal etwas nicht passen, reagieren wir schnell und unkompliziert.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/reinigung/bueroreinigung" className="btn-secondary">
              Büroreinigung
            </Link>
            <Link href="/reinigung/fensterreinigung" className="btn-secondary">
              Fensterreinigung
            </Link>
            <Link href="/reinigung/grundreinigung-baureinigung" className="btn-secondary">
              Grundreinigung
            </Link>
          </div>
        </div>
      </Section>

      <CTASection
        title="Sauberkeit auf Dauer"
        description="Lassen Sie uns besprechen, wie wir Ihre Räumlichkeiten regelmäßig reinigen können."
        primaryCTA={{ text: 'Beratung anfragen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
