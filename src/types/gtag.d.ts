// Google Analytics gtag.js type definitions

interface GtagConsentParams {
  analytics_storage?: 'granted' | 'denied'
  ad_storage?: 'granted' | 'denied'
  functionality_storage?: 'granted' | 'denied'
  personalization_storage?: 'granted' | 'denied'
  security_storage?: 'granted' | 'denied'
}

interface GtagConfigParams {
  page_path?: string
  page_title?: string
  page_location?: string
  anonymize_ip?: boolean
  [key: string]: unknown
}

declare global {
  interface Window {
    // dataLayer accepts various argument types from gtag calls
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
  }
}

export {}
