import { DoorGallery } from "@/components/DoorGallery";
import { FaqSection } from "@/components/FaqSection";
import { LeadTimeNote } from "@/components/LeadTimeNote";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { catalogFaqs, galleryFaqs } from "@/content/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

const faqs = [...galleryFaqs, ...catalogFaqs];

export const metadata = pageMetadata({
  title: "Iron Door Catalog",
  description:
    "Browse Artistic Entrances custom iron entry doors, open any style in the designer to choose glass, handle, and finish, or request the catalog from the Las Vegas team.",
  path: "/catalog",
});

export default function CatalogPage() {
  return (
    <main>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Door Catalog", path: "/catalog" },
        ])}
      />
      <section className="page-hero">
        <p className="eyebrow">Door catalog</p>
        <h1>Iron Door Catalog</h1>
        <p>
          Search the Artistic Entrances door photos by number or name. Open a
          door to choose clear, frosted, rain, or Aquatex glass and send that
          design with your quote request. For doors already installed on
          houses, see <a href="/projects">our work</a>. Prefer paper? You can{" "}
          <a data-cta="request_catalog" data-cta-location="catalog_hero" href="#request-catalog">
            request the catalog
          </a>{" "}
          from the team.
        </p>
      </section>
      <DoorGallery />
      <section className="split-section" id="request-catalog">
        <div>
          <h2>Request the Iron Door Catalog</h2>
          <p>
            Share your contact details and the Las Vegas team will send sizing,
            finish, and customization information. To choose glass, handle, and
            finish yourself, open a door above.
          </p>
          <ol className="step-list">
            <li>Note the reference number of any door you want priced.</li>
            <li>Measure the existing opening or send the architectural plans.</li>
            <li>Decide whether you want clear, frosted, rain, or Aquatex glass.</li>
            <li>Call the showroom or send a quote request with those choices.</li>
          </ol>
          <p>
            A $500 Amazon gift card is offered with the purchase of a qualifying
            custom iron entry door. Terms and conditions apply. Mention it when
            you request a quote. Requesting the catalog does not redeem the offer.
          </p>
        </div>
        <LeadForm
          leadType="catalog"
          notesLabel="Door numbers or project notes"
          submitLabel="Request the Catalog"
        />
      </section>
      <LeadTimeNote />
      <FaqSection
        heading="Door Catalog Questions"
        intro="How to use the door photos, and what a catalog request does and does not include."
        faqs={faqs}
      />
    </main>
  );
}
