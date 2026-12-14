'use client'

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>
    gtag?: (...args: unknown[]) => void
  }
}

type EventParams = Record<string, string | number | boolean>

export function trackEvent(eventName: string, rawParams: EventParams = {}) {
  if (typeof window === 'undefined') return

  // GA4 reserves `source` for traffic attribution: sending it as an event
  // parameter overwrites the session source (reports showed "home_hero / (not set)").
  // Send it as `cta_source` instead.
  const { source, ...rest } = rawParams
  const params: EventParams = source === undefined ? rest : { ...rest, cta_source: source }

  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push({ event: eventName, ...params })

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params)
  }
}
