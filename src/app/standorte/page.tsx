import { Metadata } from 'next'
import { siteConfig, locations } from '@/config/site'
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import LocationCard from '@/components/ui/LocationCard'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Standorte – Sicherheitsdienst & Reinigung in der Rhein-Main-Region',
  description: `Die ${siteConfig.companyName} ist in der gesamten Rhein-Main-Region im Einsatz: Frankfurt, Wiesbaden, Mainz, Darmstadt und weitere Städte. Firmensitz in Flörsheim am Main.`,
  path: '/standorte',
})

export default function StandortePage() {
  const breadcrumbs = [{ name: 'Standorte' }]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Startseite', url: '/' },
              { name: 'Standorte', url: '/standorte' },
            ])
          ),
        }}
      />

      <Hero
        badge="Rhein-Main-Region"
        title="Unser Einsatzgebiet in der Rhein-Main-Region"
        description={`Mit unserem Firmensitz in ${siteConfig.city} sind wir zentral in der Rhein-Main-Region positioniert. Von hier aus betreuen wir Kunden in Frankfurt, Wiesbaden, Mainz, Darmstadt und zahlreichen weiteren Städten.`}
        primaryCTA={{ text: 'Kontakt aufnehmen', href: '/kontakt' }}
        size="small"
        centered
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      <Section background="light">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-dark-900 mb-6">Regional verwurzelt, professionell im Einsatz</h2>
          <p className="text-lg text-dark-600">
            Die Rhein-Main-Region gehört zu den wirtschaftsstärksten Ballungsräumen Deutschlands. Hier treffen internationale Unternehmen, mittelständische Betriebe und öffentliche Einrichtungen auf vielfältige Anforderungen an Sicherheit und Sauberkeit. Die {siteConfig.companyName} kennt die Region und ihre Besonderheiten – und ist für Sie vor Ort.
          </p>
        </div>

        <SectionHeader
          subtitle="Unsere Standorte"
          title="Sicherheit & Reinigung in Ihrer Nähe"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location) => (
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
      </Section>

      <Section background="white">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-dark-900 mb-6">Schnelle Reaktionszeiten durch regionale Präsenz</h2>
            <div className="space-y-4 text-dark-600">
              <p>
                Unser Standort in {siteConfig.city} liegt verkehrsgünstig im Herzen des Rhein-Main-Gebiets. Die Nähe zu den Autobahnen A3, A66 und A671 ermöglicht uns kurze Anfahrtswege zu allen Einsatzorten in der Region.
              </p>
              <p>
                Ob Notfall-Einsatz oder planmäßiger Reinigungstermin – wir sind schnell vor Ort und können bei Bedarf flexibel auf Ihre Anforderungen reagieren.
              </p>
              <p>
                Durch unsere regionale Ausrichtung kennen wir die Besonderheiten der einzelnen Städte und Gemeinden und können unsere Dienstleistungen entsprechend anpassen.
              </p>
            </div>
          </div>

          <div className="card p-8">
            <h3 className="text-xl font-semibold text-dark-900 mb-6">Unser Einzugsgebiet</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Hessen', cities: 'Frankfurt, Wiesbaden, Darmstadt, Offenbach' },
                { label: 'Rheinland-Pfalz', cities: 'Mainz und Umgebung' },
                { label: 'Main-Taunus-Kreis', cities: 'Flörsheim, Hochheim, Hattersheim' },
                { label: 'Groß-Gerau', cities: 'Rüsselsheim, Kelsterbach' },
              ].map((area, index) => (
                <div key={index} className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <h4 className="font-medium text-primary-700 mb-1">{area.label}</h4>
                  <p className="text-sm text-dark-600">{area.cities}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section background="primary">
        <SectionHeader
          subtitle="Ihr Standort nicht dabei?"
          title="Wir sind auch in Ihrer Nähe aktiv"
          description="Die aufgeführten Städte sind nur eine Auswahl unseres Einsatzgebiets. Auch wenn Ihr Standort nicht aufgelistet ist, können wir Sie möglicherweise betreuen. Kontaktieren Sie uns – wir prüfen gerne, ob wir Ihnen helfen können."
        />

        <div className="text-center">
          <a href="/kontakt" className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold rounded-lg bg-primary-700 text-dark-900 hover:bg-primary-800 transition-all shadow-sm hover:shadow-md">
            Standort anfragen
          </a>
        </div>
      </Section>

      <CTASection
        title="Sicherheit & Reinigung in Ihrer Region"
        description="Kontaktieren Sie uns für ein unverbindliches Angebot – wir sind schnell bei Ihnen vor Ort."
        primaryCTA={{ text: 'Jetzt anfragen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
