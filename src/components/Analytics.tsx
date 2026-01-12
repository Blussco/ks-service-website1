'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import { useConsentSafe } from '@/context/ConsentContext'

// Google Analytics Measurement ID
const GA_MEASUREMENT_ID = 'G-GPGLQDHJ1B'

export default function Analytics() {
  const consentContext = useConsentSafe()
  const [scriptsLoaded, setScriptsLoaded] = useState(false)

  // Set default consent on mount (before any scripts load)
  useEffect(() => {
    // Initialize dataLayer and gtag function
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer.push(args)
    }

    // Set default consent to denied
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
    })
  }, [])

  // Update consent when user makes decision
  useEffect(() => {
    if (!consentContext || !consentContext.hasDecided) return

    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: consentContext.consent.analytics ? 'granted' : 'denied',
        ad_storage: 'denied',
      })
    }
  }, [consentContext?.consent.analytics, consentContext?.hasDecided, consentContext])

  // Only load GA script if user consented to analytics
  const shouldLoadScript = consentContext?.hasDecided && consentContext?.consent.analytics

  if (!shouldLoadScript) {
    return null
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
        onLoad={() => setScriptsLoaded(true)}
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            anonymize_ip: true
          });
        `}
      </Script>
    </>
  )
}
