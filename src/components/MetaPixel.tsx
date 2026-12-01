"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { metaPixelId } from "@/lib/conversions";

const PIXEL_ID = metaPixelId();

/**
 * The only fbq init + PageView on this site. Conversion events (ViewContent,
 * Contact, Lead, …) come from src/lib/analytics.ts. Guarded so a GTM Custom
 * HTML tag or a remount cannot init the same pixel twice.
 */
export function MetaPixel() {
  const pathname = usePathname();
  const firstPath = useRef(true);

  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    window.fbq?.("track", "PageView");
  }, [pathname]);

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(!f.fbq){n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
(function(id){
  try {
    if (window.__aeMetaPixelId === id) return;
    var pixels = window.fbq && window.fbq.instance && window.fbq.instance.pixelsByID;
    if (pixels && pixels[id]) { window.__aeMetaPixelId = id; return; }
  } catch (e) {}
  window.__aeMetaPixelId = id;
  fbq('init', id);
  fbq('track', 'PageView');
})('${PIXEL_ID}');`}
    </Script>
  );
}
