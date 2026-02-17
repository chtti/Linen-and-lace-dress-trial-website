import { AnalyticsEvent } from '../types';

/**
 * Tracks site interactions to Google Analytics.
 * In a real Netlify deployment, the ID is typically injected or set in the script tag.
 */
const getTrackingId = () => {
  try {
    // Check if process exists and has env (standard in many build environments)
    if (typeof process !== 'undefined' && process.env && process.env.ANALYTICS_ID) {
      return process.env.ANALYTICS_ID;
    }
  } catch (e) {
    // Silence error if process is not defined
  }
  return 'G-TRACKING_ID';
};

const TRACKING_ID = getTrackingId();

export const trackEvent = (event: AnalyticsEvent, data?: Record<string, any>) => {
  // Console logging for debugging during trial
  console.log(`[Analytics] Event: ${event}`, data);
  
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', event, {
      ...data,
      send_to: TRACKING_ID
    });
  }
};