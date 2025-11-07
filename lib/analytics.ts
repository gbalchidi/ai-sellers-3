declare global {
  interface Window {
    gtag: (...args: any[]) => void
    ym: (...args: any[]) => void
  }
}

interface EventOptions {
  category?: string
  label?: string
  value?: number
  [key: string]: any
}

export function trackEvent(
  eventName: string,
  options: EventOptions = {}
): void {
  // Google Analytics 4
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, {
      event_category: options.category,
      event_label: options.label,
      value: options.value,
      ...options,
    })
  }

  // Yandex.Metrica
  if (typeof window !== 'undefined' && window.ym) {
    window.ym(process.env.NEXT_PUBLIC_YM_ID, 'reachGoal', eventName, options)
  }

  // Console log in development
  if (process.env.NODE_ENV === 'development') {
    console.log('📊 Event tracked:', eventName, options)
  }
}

export function trackPageView(url: string): void {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', process.env.NEXT_PUBLIC_GA_ID, {
      page_path: url,
    })
  }
}

export function initializeAnalytics(): void {
  // This would be called in app/layout.tsx
  // Implementation depends on your analytics setup
}