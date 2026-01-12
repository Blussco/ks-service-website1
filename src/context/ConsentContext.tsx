'use client'

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import {
  ConsentPreferences,
  defaultConsent,
  getConsentFromStorage,
  saveConsentToStorage,
  hasConsentDecision,
  CONSENT_VERSION,
} from '@/lib/consent'

interface ConsentContextType {
  consent: ConsentPreferences
  hasDecided: boolean
  showBanner: boolean
  showSettings: boolean
  acceptAll: () => void
  acceptNecessaryOnly: () => void
  savePreferences: (analytics: boolean) => void
  openSettings: () => void
  closeSettings: () => void
  closeBanner: () => void
}

const ConsentContext = createContext<ConsentContextType | undefined>(undefined)

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentPreferences>(defaultConsent)
  const [hasDecided, setHasDecided] = useState(true) // Start true to prevent flash
  const [showBanner, setShowBanner] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Initial load
  useEffect(() => {
    setMounted(true)
    const stored = getConsentFromStorage()
    
    if (stored) {
      setConsent(stored)
      setHasDecided(true)
      setShowBanner(false)
    } else {
      setHasDecided(false)
      setShowBanner(true)
    }
  }, [])

  const updateGtagConsent = useCallback((analyticsGranted: boolean) => {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: analyticsGranted ? 'granted' : 'denied',
        ad_storage: 'denied',
      })
    }
  }, [])

  const acceptAll = useCallback(() => {
    const newConsent: ConsentPreferences = {
      necessary: true,
      analytics: true,
      consentVersion: CONSENT_VERSION,
      timestamp: new Date().toISOString(),
    }
    saveConsentToStorage(newConsent)
    setConsent(newConsent)
    setHasDecided(true)
    setShowBanner(false)
    setShowSettings(false)
    updateGtagConsent(true)
  }, [updateGtagConsent])

  const acceptNecessaryOnly = useCallback(() => {
    const newConsent: ConsentPreferences = {
      necessary: true,
      analytics: false,
      consentVersion: CONSENT_VERSION,
      timestamp: new Date().toISOString(),
    }
    saveConsentToStorage(newConsent)
    setConsent(newConsent)
    setHasDecided(true)
    setShowBanner(false)
    setShowSettings(false)
    updateGtagConsent(false)
  }, [updateGtagConsent])

  const savePreferences = useCallback((analytics: boolean) => {
    const newConsent: ConsentPreferences = {
      necessary: true,
      analytics,
      consentVersion: CONSENT_VERSION,
      timestamp: new Date().toISOString(),
    }
    saveConsentToStorage(newConsent)
    setConsent(newConsent)
    setHasDecided(true)
    setShowBanner(false)
    setShowSettings(false)
    updateGtagConsent(analytics)
  }, [updateGtagConsent])

  const openSettings = useCallback(() => {
    setShowSettings(true)
    setShowBanner(false)
  }, [])

  const closeSettings = useCallback(() => {
    setShowSettings(false)
  }, [])

  const closeBanner = useCallback(() => {
    setShowBanner(false)
  }, [])

  // Listen for custom event from Footer (to avoid hook dependency)
  useEffect(() => {
    const handleOpenSettings = () => {
      setShowSettings(true)
      setShowBanner(false)
    }

    window.addEventListener('openCookieSettings', handleOpenSettings)
    return () => window.removeEventListener('openCookieSettings', handleOpenSettings)
  }, [])

  // Don't render anything until mounted (prevents hydration issues)
  if (!mounted) {
    return <>{children}</>
  }

  return (
    <ConsentContext.Provider
      value={{
        consent,
        hasDecided,
        showBanner,
        showSettings,
        acceptAll,
        acceptNecessaryOnly,
        savePreferences,
        openSettings,
        closeSettings,
        closeBanner,
      }}
    >
      {children}
    </ConsentContext.Provider>
  )
}

// Safe hook that returns null if outside provider (for SSR/prerendering)
export function useConsentSafe(): ConsentContextType | null {
  return useContext(ConsentContext) ?? null
}

// Hook that throws if not in provider (for components that require it)
export function useConsent(): ConsentContextType {
  const context = useContext(ConsentContext)
  if (context === undefined) {
    throw new Error('useConsent must be used within a ConsentProvider')
  }
  return context
}
