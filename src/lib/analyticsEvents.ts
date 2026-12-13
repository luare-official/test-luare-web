// Public event names and non-PII parameters only. Existing GA4 tag remains the sole tag.
type AnalyticsWindow = Window & { gtag?: (...args: unknown[]) => void };
export function trackAnalyticsEvent(name: "generate_lead" | "consultation_click" | "mail_click", params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  try {
    (window as AnalyticsWindow).gtag?.("event", name, {
      ...params,
      page_location: window.location.origin + window.location.pathname,
    });
  } catch {
    // Analytics must never interfere with inquiry delivery or navigation.
  }
}
