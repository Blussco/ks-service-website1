// Consent Management Utilities
// Version für spätere Änderungen - bei Änderung hochzählen, um neuen Consent anzufordern

export const CONSENT_VERSION = 1
export const CONSENT_COOKIE_NAME = 'ks_cookie_consent'

export interface ConsentPreferences {
  necessary: boolean // Immer true, nicht abwählbar
  analytics: boolean
  consentVersion: number
  timestamp: string
}

export const defaultConsent: ConsentPreferences = {
  necessary: true,
  analytics: false,
  consentVersion: CONSENT_VERSION,
  timestamp: new Date().toISOString(),
}

export function getConsentFromStorage(): ConsentPreferences | null {
  if (typeof window === 'undefined') return null
  
  try {
    const stored = localStorage.getItem(CONSENT_COOKIE_NAME)
    if (!stored) return null
    
    const consent = JSON.parse(stored) as ConsentPreferences
    
    // Prüfen ob Consent-Version aktuell ist
    if (consent.consentVersion !== CONSENT_VERSION) {
      return null // Neuen Consent anfordern
    }
    
    return consent
  } catch {
    return null
  }
}

export function saveConsentToStorage(preferences: Partial<ConsentPreferences>): void {
  if (typeof window === 'undefined') return
  
  const consent: ConsentPreferences = {
    necessary: true, // Immer true
    analytics: preferences.analytics ?? false,
    consentVersion: CONSENT_VERSION,
    timestamp: new Date().toISOString(),
  }
  
  localStorage.setItem(CONSENT_COOKIE_NAME, JSON.stringify(consent))
}

export function hasConsentDecision(): boolean {
  return getConsentFromStorage() !== null
}

export function hasAnalyticsConsent(): boolean {
  const consent = getConsentFromStorage()
  return consent?.analytics === true
}

export function revokeConsent(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(CONSENT_COOKIE_NAME)
}
