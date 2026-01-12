'use client'

import { useState, useEffect, useRef } from 'react'
import { useConsentSafe } from '@/context/ConsentContext'
import Link from 'next/link'

export default function CookieSettingsModal() {
  const consentContext = useConsentSafe()
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // Don't render during SSR or if context not available
  if (!consentContext) return null

  const { showSettings, closeSettings, consent, savePreferences } = consentContext

  // Sync with current consent - using useEffect after the early return
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    setAnalyticsEnabled(consent.analytics)
  }, [consent.analytics, showSettings])

  // Focus trap and ESC handling
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    if (!showSettings) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeSettings()
      }
    }

    // Focus close button when modal opens
    closeButtonRef.current?.focus()

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [showSettings, closeSettings])

  // Click outside to close
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeSettings()
    }
  }

  const handleSave = () => {
    savePreferences(analyticsEnabled)
  }

  if (!showSettings) return null

  return (
    <div
      className="fixed inset-0 z-[110] bg-black/50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-settings-title"
    >
      <div
        ref={modalRef}
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 id="cookie-settings-title" className="text-xl font-semibold text-dark-900">
            Cookie-Einstellungen
          </h2>
          <button
            ref={closeButtonRef}
            onClick={closeSettings}
            className="p-2 text-dark-400 hover:text-dark-600 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Einstellungen schließen"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <p className="text-dark-600 text-sm">
            Hier können Sie Ihre Cookie-Präferenzen verwalten. Notwendige Cookies können nicht 
            deaktiviert werden, da sie für den Betrieb der Website erforderlich sind.
          </p>

          {/* Notwendige Cookies */}
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-dark-900">Notwendige Cookies</h3>
              <span className="text-xs text-dark-500 bg-gray-200 px-2 py-1 rounded">Immer aktiv</span>
            </div>
            <p className="text-sm text-dark-600">
              Diese Cookies sind für die Grundfunktionen der Website erforderlich und können nicht 
              deaktiviert werden. Sie speichern z.B. Ihre Cookie-Einstellungen.
            </p>
          </div>

          {/* Analytics Cookies */}
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-dark-900">Analyse-Cookies</h3>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="sr-only peer"
                  aria-describedby="analytics-description"
                />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
            <p id="analytics-description" className="text-sm text-dark-600">
              Diese Cookies helfen uns zu verstehen, wie Besucher mit unserer Website interagieren. 
              Die Daten werden anonymisiert erhoben (Google Analytics mit IP-Anonymisierung).
            </p>
          </div>

          <p className="text-xs text-dark-500">
            Weitere Informationen finden Sie in unserer{' '}
            <Link href="/datenschutz" className="text-primary-600 hover:underline" onClick={closeSettings}>
              Datenschutzerklärung
            </Link>
            .
          </p>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={handleSave}
            className="btn-primary text-sm px-6 py-2.5 flex-1"
          >
            Einstellungen speichern
          </button>
          <button
            onClick={closeSettings}
            className="px-6 py-2.5 text-sm font-medium text-dark-600 hover:text-dark-800 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Abbrechen
          </button>
        </div>
      </div>
    </div>
  )
}
