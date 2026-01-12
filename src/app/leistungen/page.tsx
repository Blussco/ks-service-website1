import { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig, securityServices, cleaningServices } from '@/config/site'
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo'
import Hero from '@/components/ui/Hero'
import Section, { SectionHeader } from '@/components/ui/Section'
import ServiceCard from '@/components/ui/ServiceCard'
import CTASection from '@/components/ui/CTASection'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Leistungen – Sicherheitsdienst & Reinigung',
  description: `Entdecken Sie das Leistungsspektrum der ${siteConfig.companyName}: Professioneller Sicherheitsdienst und Gebäudereinigung aus einer Hand für die Rhein-Main-Region.`,
  path: '/leistungen',
})

export default function LeistungenPage() {
  const breadcrumbs = [{ name: 'Leistungen' }]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Startseite', url: '/' },
              { name: 'Leistungen', url: '/leistungen' },
            ])
          ),
        }}
      />

      <Hero
        title="Unsere Leistungen"
        description={`Die ${siteConfig.companyName} bietet Ihnen ein umfassendes Dienstleistungsportfolio: Von professionellem Sicherheitsdienst bis zur gründlichen Gebäudereinigung erhalten Sie alles aus einer Hand.`}
        primaryCTA={{ text: 'Angebot anfragen', href: '/kontakt' }}
        size="small"
        centered
      />

      <div className="container-wide">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Sicherheitsdienst */}
      <Section background="light">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionHeader
              subtitle="Sicherheitsdienstleistungen"
              title="Schutz mit System"
              description="Unsere Sicherheitsexperten schützen Ihre Werte, Mitarbeiter und Besucher. Mit durchdachten Konzepten und geschultem Personal bieten wir individuelle Lösungen für jeden Bedarf."
              centered={false}
            />

            <div className="space-y-4 mb-8">
              <p className="text-dark-600">
                Ob Objektschutz für Gewerbeimmobilien, Sicherheitspersonal für Veranstaltungen oder zuverlässiger Empfangsdienst – wir passen unsere Leistungen exakt an Ihre Anforderungen an.
              </p>
              <p className="text-dark-600">
                Alle unsere Sicherheitsmitarbeiter verfügen über die erforderlichen Qualifikationen gemäß § 34a GewO und werden regelmäßig weitergebildet.
              </p>
            </div>

            <Link href="/sicherheitsdienst" className="btn-primary">
              Mehr über unseren Sicherheitsdienst
            </Link>
          </div>

          <div className="space-y-4">
            {securityServices.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.name}
                description={service.shortDescription}
                href={`/sicherheitsdienst/${service.slug}`}
                icon={service.icon as 'shield' | 'users' | 'door' | 'car'}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* Reinigung */}
      <Section background="white">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="lg:order-2">
            <SectionHeader
              subtitle="Reinigungsdienstleistungen"
              title="Sauberkeit schafft Vertrauen"
              description="Gepflegte Räumlichkeiten sind die Visitenkarte Ihres Unternehmens. Mit professioneller Reinigung sorgen wir für Hygiene, Wohlbefinden und einen positiven ersten Eindruck."
              centered={false}
            />

            <div className="space-y-4 mb-8">
              <p className="text-dark-600">
                Von der regelmäßigen Unterhaltsreinigung bis zur gründlichen Baureinigung – unser erfahrenes Reinigungsteam arbeitet effizient, gründlich und diskret.
              </p>
              <p className="text-dark-600">
                Wir setzen auf moderne Reinigungsmethoden und umweltverträgliche Produkte, die Ihre Gesundheit und die Umwelt schonen.
              </p>
            </div>

            <Link href="/reinigungsfirma" className="btn-primary">
              Mehr über unsere Reinigungsleistungen
            </Link>
          </div>

          <div className="space-y-4 lg:order-1">
            {cleaningServices.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.name}
                description={service.shortDescription}
                href={`/reinigung/${service.slug}`}
                icon={service.icon as 'sparkles' | 'building' | 'window' | 'hammer'}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* Vorteile */}
      <Section background="primary">
        <SectionHeader
          subtitle="Ihre Vorteile"
          title="Alles aus einer Hand"
          description="Mit der KS Service GmbH haben Sie einen zentralen Ansprechpartner für Sicherheit und Reinigung – das spart Zeit, vereinfacht die Kommunikation und schafft Synergien."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              title: 'Kosteneffizienz',
              description: 'Durch die Bündelung von Sicherheit und Reinigung bei einem Anbieter sparen Sie Verwaltungsaufwand und profitieren von attraktiven Konditionen.',
            },
            {
              icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              ),
              title: 'Ein Ansprechpartner',
              description: 'Kurze Wege, schnelle Entscheidungen: Sie haben einen festen Ansprechpartner für alle Belange rund um Sicherheit und Sauberkeit.',
            },
            {
              icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              ),
              title: 'Koordinierte Einsätze',
              description: 'Sicherheits- und Reinigungspersonal arbeiten Hand in Hand – für reibungslose Abläufe ohne Überschneidungen.',
            },
          ].map((item, index) => (
            <div key={index} className="card bg-white text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-100 text-primary-700 mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-dark-900 mb-3">{item.title}</h3>
              <p className="text-dark-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTASection
        title="Interesse geweckt?"
        description="Lassen Sie uns gemeinsam besprechen, wie wir Sie unterstützen können. Wir erstellen Ihnen gerne ein individuelles Angebot."
        primaryCTA={{ text: 'Jetzt anfragen', href: '/kontakt' }}
        variant="centered"
      />
    </>
  )
}
