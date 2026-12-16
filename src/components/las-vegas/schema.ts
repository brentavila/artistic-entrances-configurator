import { business } from "@/lib/business";
import { heroImage, lvCapsule } from "@/content/las-vegas";

/**
 * Page-level node only. The business entity itself (address, phone, areaServed,
 * hasMap, logo) is emitted once site-wide by siteGraphSchema() in the layout,
 * so this page points at it by @id instead of repeating it.
 */
export function lasVegasPageSchema() {
  const url = `${business.siteUrl}/las-vegas-iron-doors`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: "Custom Iron Doors in Las Vegas, NV",
    description: lvCapsule,
    inLanguage: "en-US",
    isPartOf: { "@id": `${business.siteUrl}/#website` },
    about: { "@id": `${business.siteUrl}/#business` },
    primaryImageOfPage: `${business.siteUrl}${heroImage.srcLarge}`,
  };
}
