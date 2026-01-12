'use client'

import { useConsentSafe } from '@/context/ConsentContext'
import Link from 'next/link'

export default function CookieBanner() {
  const consentContext = useConsentSafe()

  // Don't render during SSR or if context not available
  if (!consentContext) return null

  const { showBanner, acceptAll, acceptNecessaryOnly, openSettings } = consentContext

  if (!showBanner) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-banner-title"
      className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
    >
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
        <div className="p-6">
          <h2 id="cookie-banner-title" className="text-lg font-semibold text-dark-900 mb-3">
            Cookie-Einstellungen
          </h2>
          <p className="text-dark-600 text-sm mb-4">
            Wir verwenden Cookies, um Ihnen die bestmögliche Erfahrung auf unserer Website zu bieten. 
            Notwendige Cookies sind für die Grundfunktionen erforderlich. Analyse-Cookies helfen uns, 
            die Website zu verbessern.{' '}
            <Link href="/datenschutz" className="text-primary-600 hover:underline">
              Mehr erfahren
            </Link>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={acceptAll}
              className="btn-primary text-sm px-6 py-2.5"
              aria-label="Alle Cookies akzeptieren"
            >
              Alle akzeptieren
            </button>
            <button
              onClick={acceptNecessaryOnly}
              className="px-6 py-2.5 text-sm font-medium text-dark-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              aria-label="Nur notwendige Cookies akzeptieren"
            >
              Nur notwendige
            </button>
            <button
              onClick={openSettings}
              className="px-6 py-2.5 text-sm font-medium text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors"
              aria-label="Cookie-Einstellungen öffnen"
            >
              Einstellungen
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
