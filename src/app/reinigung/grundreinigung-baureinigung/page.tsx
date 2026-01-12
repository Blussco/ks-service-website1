import { Metadata } from 'next'
import { siteConfig } from '@/config/site'
import { generatePageMetadata, generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Grundreinigung & Baureinigung Flörsheim & Rhein-Main',
  description: `Grundreinigung und Baureinigung der ${siteConfig.companyName}: Intensive Reinigung nach Bauarbeiten, Renovierungen oder zur Grundsanierung in der Rhein-Main-Region.`,
  path: '/reinigung/grundreinigung-baureinigung',
})

export default function GrundreinigungPage() {
  const breadcrumbs = [
    { name: 'Leistungen', href: '/leistungen' },
    { name: 'Reinigung', href: '/reinigungsfirma' },
    { name: 'Grundreinigung & Baureinigung' },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: 'Grundreinigung und Baureinigung',
              description: 'Intensive Reinigung nach Bauarbeiten, Renovierungen oder zur Grundsanierung von Gebäuden.',
              url: '/reinigung/grundreinigung-baureinigung',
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
              { name: 'Grundreinigung', url: '/reinigung/grundreinigung-baureinigung' },
            ])
          ),
        }}
      />

      <Hero
        badge="Intensivreinigung"
        title="Grundreinigung & Baureinigung – Wenn es gründlich sein muss"
        description="Nach Bauarbeiten, Renovierungen oder zur Beseitigung hartnäckiger Verschmutzungen: Unsere Intensivreinigung bringt Ihre Räume auf Hochglanz."
        primaryCTA={{ text: 'Grundreinigung anfragen', href: '/kontakt' }}
        size="small"
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      <Section background="light">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-dark-900 mb-6">Intensive Reinigung für besondere Anlässe</h2>
            <div className="space-y-4 text-dark-600">
              <p>
                Die Grundreinigung geht weit über die normale Unterhaltsreinigung hinaus. Sie kommt zum Einsatz, wenn Räumlichkeiten eine besonders intensive Behandlung benötigen – sei es nach Bauarbeiten, bei einem Mieterwechsel oder zur regelmäßigen Auffrischung.
              </p>
              <p>
                Bei der Baureinigung entfernen wir Baustaub, Mörtelreste, Farbspritzer und andere Rückstände, die während der Bauphase entstanden sind. Das Ergebnis sind bezugsfertige Räume, die einen makellosen ersten Eindruck hinterlassen.
              </p>
              <p>
                Unsere erfahrenen Teams arbeiten mit professionellen Maschinen und speziellen Reinigungsmitteln, um auch hartnäckigste Verschmutzungen zu beseitigen.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-dark-900 mb-4">Unsere Leistungen</h3>
            {[
              'Baugrobreinigung (erste Reinigung nach Bauabschluss)',
              'Baufeinreinigung (finale bezugsfertige Reinigung)',
              'Grundreinigung von Böden aller Art',
              'Entfernung von hartnäckigen Verschmutzungen',
              'Reinigung nach Renovierungsarbeiten',
              'Reinigung bei Mieterwechsel',
              'Tiefenreinigung von Sanitäranlagen',
              'Maschinelle Bodenreinigung',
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
          subtitle="Baureinigung"
          title="Von der Baustelle zum bezugsfertigen Objekt"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '1',
              title: 'Baugrobreinigung',
              description: 'Erste Reinigung direkt nach Bauabschluss. Entfernung von grobem Schmutz, Bauschutt und Verpackungsmaterial.',
            },
            {
              step: '2',
              title: 'Zwischenreinigung',
              description: 'Bei mehrphasigen Bauprojekten reinigen wir zwischen den Gewerken, um einen reibungslosen Ablauf zu gewährleisten.',
            },
            {
              step: '3',
              title: 'Baufeinreinigung',
              description: 'Finale Reinigung vor der Übergabe. Alle Oberflächen werden gründlich gereinigt und poliert.',
            },
          ].map((item, index) => (
            <div key={index} className="card relative">
              <div className="absolute -top-4 left-6 w-8 h-8 rounded-full bg-accent-500 flex items-center justify-center text-dark-950 font-bold">
                {item.step}
              </div>
              <div className="pt-4">
                <h3 className="text-lg font-semibold text-dark-900 mb-2">{item.title}</h3>
                <p className="text-sm text-dark-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section background="light">
        <SectionHeader
          subtitle="Anlässe"
          title="Wann ist eine Grundreinigung sinnvoll?"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            'Nach Bauarbeiten und Renovierungen',
            'Bei Mieterwechsel',
            'Vor wichtigen Veranstaltungen',
            'Zur jährlichen Auffrischung',
            'Nach längerer Nicht-Nutzung',
            'Bei Übernahme neuer Räumlichkeiten',
            'Nach Wasserschäden (in Absprache)',
            'Vor Verkauf/Vermietung',
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg">
              <svg className="w-5 h-5 text-primary-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-sm text-dark-700">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <CTASection
        title="Einmalig gründlich reinigen?"
        description="Kontaktieren Sie uns für eine unverbindliche Besichtigung und ein passendes Angebot."
        primaryCTA={{ text: 'Jetzt anfragen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
