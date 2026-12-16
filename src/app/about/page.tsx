import {
  AboutHero,
  BuildSpecs,
  ClosingCta,
  CraftGallery,
  InPlace,
  WhatWeMake,
  WhoWeWorkWith,
} from "@/components/about/AboutSections";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { LeadTimeNote } from "@/components/LeadTimeNote";
import { ProcessInfographic } from "@/components/ProcessInfographic";
import { ShowroomMap } from "@/components/ShowroomMap";
import { aboutFaqs } from "@/content/faqs";
import { business } from "@/lib/business";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Artistic Entrances",
  description:
    "Artistic Entrances is a Las Vegas showroom for custom iron entry doors, working with homeowners, builders, and designers from design through installation options.",
  path: "/about",
});

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Artistic Entrances",
  url: `${business.siteUrl}/about`,
  mainEntity: {
    "@type": "HomeAndConstructionBusiness",
    name: business.name,
    url: business.siteUrl,
    telephone: business.phoneTel,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.street,
      addressLocality: business.city,
      addressRegion: business.region,
      postalCode: business.postalCode,
      addressCountry: business.country,
    },
  },
};

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={aboutSchema} />
      <JsonLd data={faqSchema(aboutFaqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <AboutHero />
      <WhatWeMake />
      <CraftGallery />
      <BuildSpecs />
      <ProcessInfographic />
      <InPlace />
      <WhoWeWorkWith />
      <ShowroomMap
        heading="Visit Us in Las Vegas"
        intro="Stop by to see the doors in person, talk through your opening, and have the showroom confirm measurements and price."
      />
      <LeadTimeNote />
      <FaqSection
        heading="About the Company"
        intro="What Artistic Entrances makes and how a project begins."
        faqs={aboutFaqs}
      />
      <ClosingCta />
    </main>
  );
}
