import { Metadata } from 'next'
import { siteConfig } from '@/config/site'
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import ContactForm from '@/components/ui/ContactForm'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Kontakt – Angebot anfragen',
  description: `Kontaktieren Sie die ${siteConfig.companyName} für ein unverbindliches Angebot zu Sicherheitsdienst und Reinigung. Schnelle Reaktion, persönliche Beratung.`,
  path: '/kontakt',
})

export default function KontaktPage() {
  const breadcrumbs = [{ name: 'Kontakt' }]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Startseite', url: '/' },
              { name: 'Kontakt', url: '/kontakt' },
            ])
          ),
        }}
      />

      <Hero
        badge="Kontakt"
        title="Lassen Sie uns sprechen"
        description="Sie haben Fragen oder benötigen ein Angebot? Kontaktieren Sie uns – wir melden uns schnellstmöglich bei Ihnen."
        size="small"
        centered
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      <Section background="light">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Kontaktinformationen */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-2xl font-semibold text-dark-900 mb-6">Kontaktdaten</h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-dark-900 mb-1">Adresse</h3>
                    <p className="text-dark-600">
                      {siteConfig.companyName}<br />
                      {siteConfig.address.street}<br />
                      {siteConfig.address.zip} {siteConfig.address.city}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-dark-900 mb-1">Telefon</h3>
                    <p className="text-dark-600">{siteConfig.phoneDisplay}</p>
                    <p className="text-sm text-primary-600 mt-1">Sicherheit: 24/7 erreichbar</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-dark-900 mb-1">E-Mail</h3>
                    <p className="text-dark-600">{siteConfig.email}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="font-medium text-dark-900 mb-3">Geschäftszeiten</h3>
              <div className="space-y-1 text-sm text-dark-600">
                <p>{siteConfig.businessHours.weekdays}</p>
                <p>{siteConfig.businessHours.saturday}</p>
                <p>{siteConfig.businessHours.sunday}</p>
                <p className="text-primary-600 font-medium mt-2">{siteConfig.businessHours.securityNote}</p>
              </div>
            </div>

            <div className="card bg-primary-50 border-primary-100" id="rueckruf">
              <h3 className="font-medium text-dark-900 mb-3">Rückruf anfordern</h3>
              <p className="text-sm text-dark-600 mb-4">
                Hinterlassen Sie uns Ihre Nummer im Formular – wir rufen Sie zurück.
              </p>
              <p className="text-xs text-dark-500">
                Geben Sie im Nachrichtenfeld &bdquo;Bitte um Rückruf&ldquo; an und nennen Sie ggf. einen bevorzugten Zeitraum.
              </p>
            </div>
          </div>

          {/* Kontaktformular */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-dark-900 mb-6">Anfrage senden</h2>
            <ContactForm />
          </div>
        </div>
      </Section>

      {/* Einsatzgebiet */}
      <Section background="white">
        <SectionHeader
          subtitle="Einsatzgebiet"
          title="Schnell bei Ihnen vor Ort"
          description={`Von unserem Standort in ${siteConfig.city} erreichen wir die gesamte Rhein-Main-Region schnell und zuverlässig.`}
        />

        <div className="flex flex-wrap justify-center gap-3">
          {siteConfig.serviceAreas.map((area) => (
            <span
              key={area}
              className="px-4 py-2 bg-gray-100 border border-gray-200 rounded-full text-dark-700"
            >
              {area}
            </span>
          ))}
        </div>
      </Section>

      {/* DSGVO Hinweis */}
      <Section background="light">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-xl font-semibold text-dark-900 mb-4">Hinweis zum Datenschutz</h3>
          <div className="space-y-4 text-dark-600 text-sm">
            <p>
              Die Daten, die Sie uns über das Kontaktformular senden, werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet. Wir speichern Ihre Daten nur so lange, wie es für die Bearbeitung erforderlich ist.
            </p>
            <p>
              Weitere Informationen zum Umgang mit Ihren Daten finden Sie in unserer <a href="/datenschutz" className="text-primary-600 hover:underline">Datenschutzerklärung</a>.
            </p>
            <p>
              Mit dem Absenden des Formulars stimmen Sie der Verarbeitung Ihrer Daten zur Bearbeitung Ihrer Anfrage zu.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
