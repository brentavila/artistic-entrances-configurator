import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { GoogleReviews } from "@/components/GoogleReviews";
import { JsonLd } from "@/components/JsonLd";
import { ShowroomMap } from "@/components/ShowroomMap";
import { TrustBadges } from "@/components/TrustBadges";
import {
  AreasServed,
  Capsule,
  DoorStyles,
  FinalCta,
  Gallery,
  Hero,
  HowItWorks,
  WhyIron,
} from "@/components/las-vegas/Sections";
import { StickyBar } from "@/components/las-vegas/StickyBar";
import { lasVegasBusinessSchema } from "@/components/las-vegas/schema";
import { lvDescription, lvFullTitle, lvTitle } from "@/content/las-vegas";
import { lasVegasFaqs } from "@/content/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

const base = pageMetadata({
  title: lvTitle,
  description: lvDescription,
  path: "/las-vegas-iron-doors",
});

// The root layout title template appends the site name, so the page title
// stays short here. Open Graph carries the full string.
export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, title: lvFullTitle },
};

export default function LasVegasPage() {
  return (
    <main className="lv-page">
      <JsonLd data={lasVegasBusinessSchema()} />
      <JsonLd data={faqSchema(lasVegasFaqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Custom Iron Doors in Las Vegas", path: "/las-vegas-iron-doors" },
        ])}
      />
      <Hero />
      <Capsule />
      <TrustBadges variant="strip" />
      <DoorStyles />
      <WhyIron />
      <HowItWorks />
      <ShowroomMap
        heading="Visit Our Las Vegas Showroom"
        intro="See doors in person, talk through your opening, and have the showroom confirm measurements and price."
      />
      <AreasServed />
      <Gallery />
      <GoogleReviews heading="Reviews from the Las Vegas Showroom" />
      <FaqSection
        heading="Las Vegas Iron Door Questions"
        intro="Direct answers about cost, timing, installation, and the showroom."
        faqs={lasVegasFaqs}
      />
      <FinalCta />
      <StickyBar />
    </main>
  );
}
