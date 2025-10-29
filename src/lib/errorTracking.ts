/**
 * 🐛 Error Tracking Setup
 *
 * This file sets up error tracking for production.
 * Currently configured for Sentry, but you can use any service.
 *
 * To enable:
 * 1. Sign up at sentry.io (free tier available)
 * 2. Get your DSN
 * 3. Add to .env.local: NEXT_PUBLIC_SENTRY_DSN=your_dsn_here
 * 4. Uncomment the code below
 */

// Uncomment to enable Sentry
/*
import * as Sentry from "@sentry/nextjs";

if (process.env.NEXT_PUBLIC_SENTRY_DSN && typeof window !== 'undefined') {
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 0.1, // Adjust for production (0.1 = 10% of transactions)
    environment: process.env.NODE_ENV,
    enabled: process.env.NODE_ENV === 'production',
  });
}
*/

/**
 * Log error to tracking service
 */
export function logError(error: Error, context?: Record<string, unknown>) {
  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.error('Error:', error);
    console.error('Context:', context);
  }

  // In production, send to error tracking service
  if (process.env.NODE_ENV === 'production') {
    // Uncomment when Sentry is set up
    // Sentry.captureException(error, { extra: context });

    // Or use another service like LogRocket, Rollbar, etc.
  }
}

/**
 * Log custom event (analytics)
 */
export function logEvent(eventName: string, data?: Record<string, unknown>) {
  // Development logging
  if (process.env.NODE_ENV === 'development') {
    console.log(`Event: ${eventName}`, data);
  }

  // Production analytics
  if (typeof window !== 'undefined' && process.env.NODE_ENV === 'production') {
    // Google Analytics
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if ((window as any).gtag) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).gtag('event', eventName, data);
    }

    // Or Mixpanel, Amplitude, etc.
    // if ((window as any).mixpanel) {
    //   (window as any).mixpanel.track(eventName, data);
    // }
  }
}

/**
 * Log API errors specifically
 */
export function logApiError(endpoint: string, error: Error, statusCode?: number) {
  logError(error, {
    type: 'API_ERROR',
    endpoint,
    statusCode,
    timestamp: new Date().toISOString(),
  });
}

/**
 * Log user actions (for analytics)
 */
export function logUserAction(action: string, data?: Record<string, unknown>) {
  logEvent(`user_${action}`, {
    ...data,
    timestamp: new Date().toISOString(),
  });
}

/**
 * Set user context for error tracking
 */
export function setUserContext(user: { id?: string; email?: string; name?: string }) {
  if (process.env.NODE_ENV === 'production') {
    // Uncomment when Sentry is set up
    // Sentry.setUser({
    //   id: user.id,
    //   email: user.email,
    //   username: user.name,
    // });
  }
}

/**
 * Clear user context (on logout)
 */
export function clearUserContext() {
  if (process.env.NODE_ENV === 'production') {
    // Uncomment when Sentry is set up
    // Sentry.setUser(null);
  }
}

const errorTracking = {
  logError,
  logEvent,
  logApiError,
  logUserAction,
  setUserContext,
  clearUserContext,
};

export default errorTracking;
