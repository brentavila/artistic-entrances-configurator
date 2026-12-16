import { business, serviceCities } from "@/lib/business";
import { heroImage, lvCapsule } from "@/content/las-vegas";
import { localBusinessSchema } from "@/lib/seo";

const cityTypes = new Set(["Las Vegas", "Henderson", "North Las Vegas", "Boulder City"]);

/** Same entity as the site-wide schema, with page-level detail added on top. */
export function lasVegasBusinessSchema() {
  const base = localBusinessSchema();
  return {
    ...base,
    "@id": `${business.siteUrl}/#business`,
    url: `${business.siteUrl}/las-vegas-iron-doors`,
    description: lvCapsule,
    logo: `${business.siteUrl}/brand/logo-horizontal.png`,
    image: [
      `${business.siteUrl}${heroImage.srcLarge}`,
      `${business.siteUrl}/media/doors/full/website-images-1.webp`,
    ],
    areaServed: serviceCities.map((name) => ({
      "@type": cityTypes.has(name) ? "City" : "Place",
      name,
      containedInPlace: { "@type": "State", name: business.regionName },
    })),
  };
}
