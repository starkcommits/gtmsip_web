declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
    __setAnalyticsConsent?: (granted: boolean) => void;
  }
}

export const GTM_ID = "GTM-PSDQTD5B";
export const GA_MEASUREMENT_ID = "G-DB39Z0E2EF";
export const CONSENT_STORAGE_KEY = "gtmsip_cookie_consent";

export type ConsentStatus = "granted" | "denied" | null;

export function getAnalyticsConsent(): ConsentStatus {
  if (typeof window === "undefined") return null;
  try {
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "granted" || val === "denied") return val;
  } catch {
    /* ignore */
  }
  return null;
}

export function setAnalyticsConsent(granted: boolean) {
  if (typeof window === "undefined") return;
  if (typeof window.__setAnalyticsConsent === "function") {
    window.__setAnalyticsConsent(granted);
  } else {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, granted ? "granted" : "denied");
    } catch {
      /* ignore */
    }
  }
}

export function openCookieSettings() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("gtmsip-open-cookie-settings"));
  }
}

/**
 * Tracks a pageview in Google Analytics (GA4) and Google Tag Manager (GTM)
 * only after user analytics consent has been granted.
 */
export function trackPageView(pagePath: string, pageTitle?: string) {
  if (typeof window === "undefined" || getAnalyticsConsent() !== "granted") return;

  const title = pageTitle || document.title;
  const location = window.location.href;

  if (typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_title: title,
      page_location: location,
      page_path: pagePath,
      send_to: GA_MEASUREMENT_ID,
    });
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: "page_view",
      page_path: pagePath,
      page_title: title,
      page_location: location,
    });
  }
}

/**
 * Tracks custom interaction & conversion events only after user analytics consent.
 */
export function trackEvent(eventName: string, params: Record<string, any> = {}) {
  if (typeof window === "undefined" || getAnalyticsConsent() !== "granted") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...params,
    });
  }
}
