// Error monitoring for CaseKeeper
// Replace with Sentry or similar in production

type ErrorContext = {
  userId?: string
  caseId?: string
  additionalInfo?: Record<string, any>
}

class ErrorMonitor {
  private dsn: string | null = null
  private enabled: boolean = false

  init(dsn?: string) {
    this.dsn = dsn || import.meta.env.VITE_SENTRY_DSN || null
    this.enabled = !!this.dsn
    
    if (this.enabled) {
      console.log('[ErrorMonitor] Initialized')
      this.setupGlobalHandlers()
    }
  }

  private setupGlobalHandlers() {
    window.addEventListener('error', (event) => {
      this.captureException(event.error)
    })

    window.addEventListener('unhandledrejection', (event) => {
      this.captureException(event.reason)
    })
  }

  captureException(error: Error, context?: ErrorContext) {
    const errorData = {
      message: error?.message || 'Unknown error',
      stack: error?.stack,
      timestamp: new Date().toISOString(),
      url: window.location.href,
      userAgent: navigator.userAgent,
      context,
    }

    if (this.enabled) {
      // In production, send to Sentry/Error monitoring service
      console.log('[ErrorMonitor] Captured:', errorData)
    } else {
      console.error('[ErrorMonitor]', errorData)
    }
  }

  captureMessage(message: string, level: 'info' | 'warning' | 'error' = 'info', context?: ErrorContext) {
    const data = {
      message,
      level,
      timestamp: new Date().toISOString(),
      url: window.location.href,
      context,
    }

    if (this.enabled) {
      console.log('[ErrorMonitor]', data)
    } else {
      console.log(`[${level.toUpperCase()}]`, message)
    }
  }

  setUser(userId: string) {
    console.log('[ErrorMonitor] User context set:', userId)
  }

  clearUser() {
    console.log('[ErrorMonitor] User context cleared')
  }
}

export const errorMonitor = new ErrorMonitor()
