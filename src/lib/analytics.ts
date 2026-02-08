// Simple analytics tracking for CaseKeeper
// Replace with actual analytics provider (PostHog, Google Analytics, etc.)

type AnalyticsEvent = {
  name: string
  properties?: Record<string, any>
  timestamp?: Date
}

class Analytics {
  private enabled: boolean = false
  private apiKey: string | null = null

  init(apiKey?: string) {
    this.apiKey = apiKey || import.meta.env.VITE_ANALYTICS_API_KEY || null
    this.enabled = !!this.apiKey
    
    if (this.enabled) {
      console.log('[Analytics] Initialized')
    }
  }

  track(event: string | AnalyticsEvent) {
    if (!this.enabled) {
      console.log('[Analytics] Track:', event)
      return
    }

    const eventData = typeof event === 'string' 
      ? { name: event, timestamp: new Date() }
      : { ...event, timestamp: event.timestamp || new Date() }

    // In production, send to actual analytics endpoint
    // Example: fetch('https://api.analytics.com/track', { ... })
    console.log('[Analytics] Tracked:', eventData)
  }

  // Page view tracking
  pageview(path: string, title?: string) {
    this.track({
      name: 'page_view',
      properties: {
        path,
        title,
        url: window.location.href,
        referrer: document.referrer,
      }
    })
  }

  // User actions
  click(element: string, properties?: Record<string, any>) {
    this.track({
      name: 'ui_click',
      properties: {
        element,
        ...properties,
      }
    })
  }

  // Form interactions
  formStart(formId: string) {
    this.track({
      name: 'form_start',
      properties: { form_id: formId }
    })
  }

  formSubmit(formId: string, success: boolean) {
    this.track({
      name: 'form_submit',
      properties: { form_id: formId, success }
    })
  }

  // Case management
  caseCreated(caseId: string) {
    this.track({
      name: 'case_created',
      properties: { case_id: caseId }
    })
  }

  caseViewed(caseId: string) {
    this.track({
      name: 'case_viewed',
      properties: { case_id: caseId }
    })
  }

  // Feature usage
  featureUsed(feature: string) {
    this.track({
      name: 'feature_used',
      properties: { feature }
    })
  }
}

export const analytics = new Analytics()

// React hook for page views
export function usePageTracking(path: string, title?: string) {
  React.useEffect(() => {
    analytics.pageview(path, title)
  }, [path, title])
}
