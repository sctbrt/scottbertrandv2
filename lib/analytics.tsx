/**
 * Analytics Utilities
 *
 * Lightweight analytics tracking abstraction.
 * Designed to work with Cloudflare Web Analytics or similar privacy-focused solutions.
 */

/**
 * Event types for tracking
 */
export type AnalyticsEvent =
  | "page_view"
  | "cta_click"
  | "form_start"
  | "form_submit"
  | "form_error"
  | "system_view"
  | "filter_change"
  | "external_link";

/**
 * Event properties
 */
export interface AnalyticsEventProps {
  page?: string;
  section?: string;
  action?: string;
  label?: string;
  value?: number;
  systemSlug?: string;
  formId?: string;
  errorType?: string;
  filterType?: string;
  filterValue?: string;
  linkUrl?: string;
}

/**
 * Track an analytics event
 *
 * This is a thin abstraction that can be connected to any analytics provider.
 * Currently supports:
 * - Console logging in development
 * - Cloudflare Web Analytics (no configuration needed)
 * - Custom event handlers via window.trackEvent
 */
export function trackEvent(
  event: AnalyticsEvent,
  props?: AnalyticsEventProps
): void {
  // Development logging
  if (process.env.NODE_ENV === "development") {
    console.info("[Analytics]", event, props);
    return;
  }

  // Check for custom event handler (for third-party integrations)
  if (typeof window !== "undefined" && "trackEvent" in window) {
    (window as unknown as { trackEvent: (e: string, p?: AnalyticsEventProps) => void }).trackEvent(
      event,
      props
    );
  }

  // Cloudflare Web Analytics automatically tracks page views
  // Custom events can be sent via the Beacon API if needed
}

/**
 * Track a CTA click
 */
export function trackCTAClick(label: string, section?: string): void {
  trackEvent("cta_click", { label, section });
}

/**
 * Track form interaction
 */
export function trackFormStart(formId: string): void {
  trackEvent("form_start", { formId });
}

export function trackFormSubmit(formId: string): void {
  trackEvent("form_submit", { formId });
}

export function trackFormError(formId: string, errorType: string): void {
  trackEvent("form_error", { formId, errorType });
}

/**
 * Track system/case study view
 */
export function trackSystemView(systemSlug: string): void {
  trackEvent("system_view", { systemSlug });
}

/**
 * Track filter changes on systems page
 */
export function trackFilterChange(filterType: string, filterValue: string): void {
  trackEvent("filter_change", { filterType, filterValue });
}

/**
 * Track external link clicks
 */
export function trackExternalLink(linkUrl: string): void {
  trackEvent("external_link", { linkUrl });
}

/**
 * Analytics Script Component
 *
 * Include this in the root layout to enable Cloudflare Web Analytics.
 * Replace the token with your actual Cloudflare token.
 */
export function AnalyticsScript({ token }: { token?: string }) {
  if (!token) return null;

  return (
    <script
      defer
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token })}
    />
  );
}
