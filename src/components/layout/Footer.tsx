'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { siteConfig, securityServices, cleaningServices, locations } from '@/config/site'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleOpenCookieSettings = () => {
    // Dispatch custom event that ConsentContext listens for
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('openCookieSettings'))
    }
  }

  return (
    <footer className="bg-primary-900 text-white">
      {/* Main Footer */}
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt={`${siteConfig.companyName} Logo`}
                width={48}
                height={48}
                className="h-12 w-auto brightness-0 invert"
              />
              <div>
                <span className="font-display font-bold text-white">{siteConfig.shortName}</span>
                <span className="text-primary-300 text-sm block -mt-1">GmbH</span>
              </div>
            </Link>
            <p className="text-primary-200 mb-6 max-w-sm">
              Ihr zuverlässiger Partner für Sicherheitsdienst und professionelle Reinigung in {siteConfig.city} und der gesamten {siteConfig.region}-Region.
            </p>
            <div className="space-y-3 text-sm text-primary-200">
              <p className="flex items-start gap-3">
                <svg className="w-5 h-5 text-accent-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>
                  {siteConfig.address.street}<br />
                  {siteConfig.address.zip} {siteConfig.address.city}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <svg className="w-5 h-5 text-accent-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href={`tel:${siteConfig.phone}`} className="hover:text-white transition-colors">
                  {siteConfig.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <svg className="w-5 h-5 text-accent-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors">
                  {siteConfig.email}
                </a>
              </p>
            </div>
            <div className="mt-4 p-3 bg-accent-500/20 border border-accent-500/30 rounded-lg inline-block">
              <p className="text-accent-300 text-sm font-medium">
                🔒 Sicherheitsdienst: 24/7 erreichbar
              </p>
            </div>
          </div>

          {/* Leistungen */}
          <div>
            <h3 className="font-display font-bold text-white mb-4">Sicherheitsdienst</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/sicherheitsdienst" className="text-primary-300 hover:text-white transition-colors text-sm">
                  Übersicht
                </Link>
              </li>
              {securityServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/sicherheitsdienst/${service.slug}`}
                    className="text-primary-300 hover:text-white transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-display font-bold text-white mb-4 mt-6">Reinigung</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/reinigungsfirma" className="text-primary-300 hover:text-white transition-colors text-sm">
                  Übersicht
                </Link>
              </li>
              {cleaningServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/reinigung/${service.slug}`}
                    className="text-primary-300 hover:text-white transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Standorte */}
          <div>
            <h3 className="font-display font-bold text-white mb-4">Standorte</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/standorte" className="text-primary-300 hover:text-white transition-colors text-sm">
                  Alle Standorte
                </Link>
              </li>
              {locations.map((location) => (
                <li key={location.slug}>
                  <Link
                    href={`/standorte/${location.slug}`}
                    className="text-primary-300 hover:text-white transition-colors text-sm"
                  >
                    {location.name}
                    {location.isHeadquarters && (
                      <span className="ml-1 text-accent-400 text-xs">(Sitz)</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Unternehmen */}
          <div>
            <h3 className="font-display font-bold text-white mb-4">Unternehmen</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/ueber-uns" className="text-primary-300 hover:text-white transition-colors text-sm">
                  Über uns
                </Link>
              </li>
              <li>
                <Link href="/qualifikationen" className="text-primary-300 hover:text-white transition-colors text-sm">
                  Qualifikationen
                </Link>
              </li>
              <li>
                <Link href="/referenzen" className="text-primary-300 hover:text-white transition-colors text-sm">
                  Referenzen
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-primary-300 hover:text-white transition-colors text-sm">
                  Häufige Fragen
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="text-primary-300 hover:text-white transition-colors text-sm">
                  Kontakt
                </Link>
              </li>
            </ul>

            <h3 className="font-display font-bold text-white mb-4 mt-6">Rechtliches</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/impressum" className="text-primary-300 hover:text-white transition-colors text-sm">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="text-primary-300 hover:text-white transition-colors text-sm">
                  Datenschutz
                </Link>
              </li>
              {mounted && (
                <li>
                  <button
                    onClick={handleOpenCookieSettings}
                    className="text-primary-300 hover:text-white transition-colors text-sm text-left"
                    type="button"
                  >
                    Cookie-Einstellungen
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-800">
        <div className="container-wide py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-primary-300">
          <p>
            © {currentYear} {siteConfig.companyName}. Alle Rechte vorbehalten.
          </p>
          <p>
            Sicherheitsdienst & Reinigungsfirma in {siteConfig.city}
          </p>
        </div>
      </div>
    </footer>
  )
}
