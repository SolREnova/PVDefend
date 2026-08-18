"use client";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export type TrackEvent =
  | "phone_click"
  | "form_submit"
  | "free_check_click"
  | "quote_click"
  | "social_click"
  | "pricing_engagement"
  | "photo_cta_click";

export function track(event: TrackEvent, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...payload });

  if (typeof window.gtag === "function") {
    window.gtag("event", event, payload);
  }

  if (typeof window.fbq === "function") {
    const pixelMap: Partial<Record<TrackEvent, string>> = {
      form_submit: "Lead",
      free_check_click: "Contact",
      phone_click: "Contact",
      quote_click: "Contact",
    };
    window.fbq("track", pixelMap[event] ?? "ViewContent", payload);
  }
}
