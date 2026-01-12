import { Metadata } from 'next'
import { siteConfig } from '@/config/site'
import { generatePageMetadata, generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Büroreinigung Flörsheim & Rhein-Main',
  description: `Professionelle Büroreinigung der ${siteConfig.companyName}: Saubere Arbeitsplätze für produktive Mitarbeiter in Flörsheim und der Rhein-Main-Region.`,
  path: '/reinigung/bueroreinigung',
})

export default function BueroreinigungPage() {
  const breadcrumbs = [
    { name: 'Leistungen', href: '/leistungen' },
    { name: 'Reinigung', href: '/reinigungsfirma' },
    { name: 'Büroreinigung' },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: 'Büroreinigung',
              description: 'Professionelle Büroreinigung für ein hygienisches und produktives Arbeitsumfeld.',
              url: '/reinigung/bueroreinigung',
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
              { name: 'Büroreinigung', url: '/reinigung/bueroreinigung' },
            ])
          ),
        }}
      />

      <Hero
        badge="Gebäudereinigung"
        title="Büroreinigung – Produktive Arbeitsumgebungen beginnen mit Sauberkeit"
        description="Ein sauberes Büro fördert Konzentration, Wohlbefinden und Gesundheit. Unsere professionelle Büroreinigung sorgt für makellose Arbeitsplätze."
        primaryCTA={{ text: 'Büroreinigung anfragen', href: '/kontakt' }}
        size="small"
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      <Section background="light">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-dark-900 mb-6">Saubere Büros für zufriedene Mitarbeiter</h2>
            <div className="space-y-4 text-dark-600">
              <p>
                Das Büro ist der Ort, an dem Ideen entstehen und Arbeit erledigt wird. Ein sauberes, gepflegtes Arbeitsumfeld trägt maßgeblich zur Motivation und Gesundheit Ihrer Mitarbeiter bei.
              </p>
              <p>
                Unsere Büroreinigung umfasst alle Bereiche Ihrer Geschäftsräume: von den Arbeitsplätzen über Besprechungsräume bis hin zu Küchen und Sanitäranlagen. Wir reinigen gründlich, diskret und zu Zeiten, die Ihren Betrieb nicht stören.
              </p>
              <p>
                Besonderes Augenmerk legen wir auf Hygiene – gerade in Gemeinschaftsbereichen und an häufig berührten Oberflächen wie Türklinken, Lichtschaltern und Handläufen.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-dark-900 mb-4">Unsere Büroreinigung umfasst</h3>
            {[
              'Reinigung von Schreibtischen und Arbeitsflächen',
              'Staubwischen und Staubsaugen',
              'Reinigung von Besprechungsräumen',
              'Küchen- und Teeküchenreinigung',
              'Sanitärreinigung und Hygiene',
              'Pflege von Eingangs- und Empfangsbereichen',
              'Papierkörbe leeren und Entsorgung',
              'Desinfektion von Kontaktflächen',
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
          subtitle="Branchen"
          title="Büroreinigung für alle Unternehmensgrößen"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Kleine Büros', description: 'Start-ups und Kleinunternehmen' },
            { title: 'Großraumbüros', description: 'Open-Space-Konzepte und Co-Working' },
            { title: 'Verwaltungen', description: 'Behörden und öffentliche Einrichtungen' },
            { title: 'Unternehmenszentralen', description: 'Repräsentative Bürokomplexe' },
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
            <h2 className="text-dark-900 mb-6">Reinigung außerhalb der Arbeitszeiten</h2>
            <p className="text-dark-600 mb-6">
              Unsere Reinigungsteams sind flexibel einsetzbar. Auf Wunsch reinigen wir am frühen Morgen, am Abend oder am Wochenende – so stören wir Ihren Betriebsablauf nicht und Ihre Mitarbeiter kommen jeden Tag in saubere Räume.
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white border border-gray-200 rounded-lg">
                <div className="text-2xl font-bold text-primary-600 mb-1">Morgens</div>
                <p className="text-xs text-dark-600">vor Arbeitsbeginn</p>
              </div>
              <div className="text-center p-4 bg-white border border-gray-200 rounded-lg">
                <div className="text-2xl font-bold text-primary-600 mb-1">Abends</div>
                <p className="text-xs text-dark-600">nach Feierabend</p>
              </div>
              <div className="text-center p-4 bg-white border border-gray-200 rounded-lg">
                <div className="text-2xl font-bold text-primary-600 mb-1">Wochenende</div>
                <p className="text-xs text-dark-600">Sa & So</p>
              </div>
            </div>
          </div>
          <div className="card p-8">
            <h3 className="text-xl font-semibold text-dark-900 mb-4">Hygiene am Arbeitsplatz</h3>
            <p className="text-dark-600 mb-4">
              Gerade in Zeiten erhöhter Gesundheitsanforderungen legen wir besonderen Wert auf Hygiene. Regelmäßige Desinfektion von Kontaktflächen gehört bei uns zum Standard.
            </p>
            <ul className="space-y-2 text-sm text-dark-600">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
                Türklinken und Handläufe
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
                Lichtschalter und Aufzugtasten
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
                Gemeinschaftsküchen
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
                Sanitäranlagen
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <CTASection
        title="Saubere Büros für produktive Teams"
        description="Kontaktieren Sie uns für ein individuelles Angebot zur Büroreinigung."
        primaryCTA={{ text: 'Jetzt anfragen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
