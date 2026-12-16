"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  currentPageType,
  isShopUrl,
  trackClientPageView,
  trackContact,
  trackCta,
  trackShopClick,
  type ContactMethod,
} from "@/lib/analytics";
import { captureAttribution } from "@/lib/attribution";

function contactMethod(href: string): ContactMethod | null {
  const lower = href.toLowerCase();
  if (lower.startsWith("tel:")) return "phone";
  if (lower.startsWith("mailto:")) return "email";
  if (lower.startsWith("sms:")) return "sms";
  if (
    /^https?:\/\/(www\.)?(google\.[a-z.]+\/maps|maps\.google\.|maps\.app\.goo\.gl|goo\.gl\/maps|maps\.apple\.com)/.test(
      lower,
    )
  ) {
    return "directions";
  }
  return null;
}

/** Captures campaign attribution once, then tracks clicks site-wide. */
export function AnalyticsProvider() {
  const pathname = usePathname();
  const firstPath = useRef(true);

  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    trackClientPageView();
  }, [pathname]);

  useEffect(() => {
    captureAttribution();

    function onClick(event: MouseEvent) {
      try {
        const target = event.target;
        if (!(target instanceof Element)) return;
        const locationOf = (el: Element) =>
          el.closest("[data-cta-location]")?.getAttribute("data-cta-location") ||
          currentPageType();

        const link = target.closest("a[href]");
        const href = link?.getAttribute("href") ?? "";
        const method = link ? contactMethod(href) : null;
        if (link && method) {
          const phone =
            method === "phone"
              ? (link.textContent ?? "").trim() || href.replace(/^tel:/i, "")
              : undefined;
          trackContact(method, locationOf(link), { phone });
        }
        if (link && isShopUrl(href)) {
          trackShopClick(href.slice(0, 200), locationOf(link));
        }

        const cta = target.closest("[data-cta]");
        if (cta) {
          const destination = cta.getAttribute("href") ?? undefined;
          trackCta(cta.getAttribute("data-cta") ?? "unknown", locationOf(cta), destination);
        }
      } catch {
        /* never throw from a click handler */
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
