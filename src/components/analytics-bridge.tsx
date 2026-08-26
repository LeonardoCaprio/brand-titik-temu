"use client";

import { useEffect } from "react";

type AnalyticsPayload = {
  event: string;
  href?: string;
  label?: string;
  path: string;
};

declare global {
  interface Window {
    dataLayer?: AnalyticsPayload[];
  }
}

export function AnalyticsBridge() {
  useEffect(() => {
    const trackClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const element = target?.closest<HTMLElement>("[data-event]");
      if (!element?.dataset.event) return;

      const payload: AnalyticsPayload = {
        event: element.dataset.event,
        href: element instanceof HTMLAnchorElement ? element.href : undefined,
        label: element.textContent?.trim(),
        path: window.location.pathname,
      };

      window.dataLayer?.push(payload);
      window.dispatchEvent(new CustomEvent("temu:analytics", { detail: payload }));
    };

    document.addEventListener("click", trackClick);
    return () => document.removeEventListener("click", trackClick);
  }, []);

  return null;
}
