import { Metadata } from 'next'
import { siteConfig } from '@/config/site'
import { generatePageMetadata } from '@/lib/seo'
import Section from '@/components/ui/Section'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Impressum',
  description: `Impressum der ${siteConfig.companyName} – Angaben gemäß § 5 TMG.`,
  path: '/impressum',
  noIndex: true,
})

export default function ImpressumPage() {
  const breadcrumbs = [{ name: 'Impressum' }]

  return (
    <>
      <div className="pt-24 md:pt-28">
        <div className="container-wide">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      <Section background="white">
        <div className="max-w-3xl mx-auto prose  prose-lg">
          <h1>Impressum</h1>

          <h2>Angaben gemäß § 5 TMG</h2>
          <p>
            <strong>{siteConfig.companyName}</strong><br />
            {siteConfig.address.street}<br />
            {siteConfig.address.zip} {siteConfig.address.city}
          </p>

          <h2>Vertreten durch</h2>
          <p>
            Geschäftsführer: {siteConfig.impressum.geschaeftsfuehrer}
          </p>

          <h2>Kontakt</h2>
          <p>
            Telefon: {siteConfig.phoneDisplay}<br />
            E-Mail: {siteConfig.email}
          </p>

          <h2>Registereintrag</h2>
          <p>
            Eintragung im Handelsregister.<br />
            Registergericht: {siteConfig.impressum.registergericht}<br />
            Registernummer: {siteConfig.impressum.handelsregister}
          </p>

          <h2>Umsatzsteuer-ID</h2>
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
            {siteConfig.impressum.ustIdNr}
          </p>

          <h2>Berufsbezeichnung und berufsrechtliche Regelungen</h2>
          <p>
            Berufsbezeichnung: Sicherheitsdienstleister, Gebäudereiniger<br />
            Zuständige Aufsichtsbehörde: [zuständige Behörde eintragen]<br />
            <br />
            Erlaubnis nach § 34a GewO (Bewachungsgewerbe) erteilt durch: [Behörde eintragen]
          </p>

          <h2>Streitschlichtung</h2>
          <p>
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
            <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">
              https://ec.europa.eu/consumers/odr/
            </a>
          </p>
          <p>
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen.
          </p>

          <h2>Haftung für Inhalte</h2>
          <p>
            Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den
            allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch
            nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach
            Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
          </p>
          <p>
            Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen
            Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt
            der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden
            Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
          </p>

          <h2>Haftung für Links</h2>
          <p>
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss
            haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die
            Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten
            verantwortlich.
          </p>
          <p>
            Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft.
            Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente
            inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer
            Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige
            Links umgehend entfernen.
          </p>

          <h2>Urheberrecht</h2>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem
            deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
            Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des
            jeweiligen Autors bzw. Erstellers.
          </p>
          <p>
            Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch
            gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die
            Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet.
            Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen
            entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte
            umgehend entfernen.
          </p>

          <div className="mt-12 p-6 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-amber-400 font-medium mb-2">⚠️ Wichtiger Hinweis</p>
            <p className="text-dark-600 text-sm">
              Dieses Impressum ist ein Muster und muss vor der Veröffentlichung der Website rechtssicher
              angepasst werden. Bitte lassen Sie die Angaben von einem Rechtsanwalt prüfen und ergänzen Sie
              alle Platzhalter mit den korrekten Daten.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
