"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** Sends an event to Google Analytics through the tag that Tag Manager loads. */
export function track(name: string, params: Record<string, string> = {}) {
  window.dataLayer = window.dataLayer || [];
  // Google's tag only accepts the `arguments` object here, not an array.
  (function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  })("event", name, { page_path: window.location.pathname, ...params });
}

/** Counts the clicks that turn into enquiries: WhatsApp, phone and social links. */
export function LeadTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a");
      if (!link) return;
      const label = (link.getAttribute("aria-label") || link.textContent || "").trim().slice(0, 80);
      if (link.href.startsWith("https://wa.me/")) track("whatsapp_click", { link_text: label });
      else if (link.href.startsWith("tel:")) track("phone_click", { link_text: label });
      else if (/instagram|facebook|linkedin/.test(link.hostname)) track("social_click", { link_text: label });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
