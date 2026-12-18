export type AnalyticsEventName =
  | "hero_cta_click"
  | "sticky_bar_click"
  | "train_step_complete"
  | "train_whatsapp_send"
  | "menu_filter_used"
  | "cart_add"
  | "cart_checkout"
  | "booking_whatsapp_send"
  | "directions_click"
  | "concierge_open"
  | "concierge_fallback";

export function trackEvent(
  event: AnalyticsEventName,
  props?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    plausible?: (e: string, opts?: { props?: Record<string, unknown> }) => void;
    dataLayer?: Array<Record<string, unknown>>;
  };

  if (typeof w.plausible === "function") {
    w.plausible(event, { props });
  }
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event, ...props });
  }
}

