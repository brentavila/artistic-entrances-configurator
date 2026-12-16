import { LazyClip } from "@/components/LazyClip";
import { TrackedPhone } from "@/components/TrackedPhone";
import {
  clips,
  doorStyles,
  galleryImages,
  heroImage,
  lvCapsule,
  lvH1,
  lvSubhead,
  steps,
  whyIron,
  type LvImage,
} from "@/content/las-vegas";
import { business } from "@/lib/business";
import "@/styles/las-vegas.css";

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${business.street}, ${business.city}, ${business.region} ${business.postalCode}`,
)}`;

function Photo({
  image,
  sizes,
  priority = false,
}: {
  image: LvImage;
  sizes: string;
  priority?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={image.alt}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      height={image.height}
      loading={priority ? "eager" : "lazy"}
      sizes={sizes}
      src={image.src}
      srcSet={`${image.src} ${image.width}w, ${image.srcLarge} ${image.largeWidth}w`}
      width={image.width}
    />
  );
}

export function Hero() {
  return (
    <section className="lv-hero" aria-labelledby="lv-h1">
      <div className="lv-hero-copy">
        <p className="lv-eyebrow">Las Vegas, Nevada showroom</p>
        <h1 id="lv-h1">{lvH1}</h1>
        <p className="lv-sub">{lvSubhead}</p>
        <div className="lv-actions">
          <a
            className="lv-btn lv-btn-primary"
            data-cta="design_your_door"
            data-cta-location="landing_hero"
            href="/design-your-door"
          >
            Request a Personalized Quote
          </a>
          <p className="lv-call">
            <span>Or call us</span>
            <TrackedPhone className="lv-call-number" location="landing_hero" />
          </p>
        </div>
        <address className="lv-nap">
          <strong>{business.name}</strong>
          <span>
            {business.street}, {business.city}, {business.region}{" "}
            {business.postalCode}
          </span>
          <span>{business.hoursLabel}</span>
          <a
            className="lv-nap-link"
            data-cta-location="landing_hero_directions"
            href={directionsUrl}
          >
            Get directions
          </a>
        </address>
      </div>
      <figure className="lv-hero-figure">
        <Photo
          image={heroImage}
          priority
          sizes="(max-width: 900px) 90vw, 440px"
        />
      </figure>
    </section>
  );
}

export function Capsule() {
  return (
    <section className="lv-capsule" aria-label="About the showroom">
      <p>{lvCapsule}</p>
    </section>
  );
}

export function DoorStyles() {
  return (
    <section className="lv-section" aria-labelledby="lv-styles-h">
      <div className="lv-intro">
        <p className="lv-eyebrow">Door styles</p>
        <h2 id="lv-styles-h">Iron Entry Doors Designed for Your Home</h2>
        <p>
          Start from a style you like. Glass, handle, finish, and size are
          chosen for your opening and confirmed by the team before anything is
          built.
        </p>
      </div>
      <ul className="lv-cards">
        {doorStyles.map((card) => (
          <li key={card.title}>
            <div className="lv-card-img">
              <Photo
                image={card.image}
                sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 280px"
              />
              <span className="lv-tag">{card.tag}</span>
            </div>
            <h3>{card.title}</h3>
            <p>{card.copy}</p>
          </li>
        ))}
      </ul>
      <p className="lv-more">
        <a
          className="lv-btn lv-btn-ghost"
          href="/catalog"
          data-cta-location="landing_styles_gallery"
        >
          Browse the door catalog
        </a>
        <a
          className="lv-btn lv-btn-primary"
          data-cta="design_your_door"
          data-cta-location="landing_styles"
          href="/design-your-door"
        >
          Design your door
        </a>
      </p>
    </section>
  );
}

export function WhyIron() {
  return (
    <section className="lv-band" aria-labelledby="lv-why-h">
      <div className="lv-section lv-why">
        <div className="lv-intro">
          <p className="lv-eyebrow">Why iron</p>
          <h2 id="lv-why-h">Why Choose an Iron Door for a Las Vegas Home</h2>
        </div>
        <ul className="lv-points">
          {whyIron.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="lv-section" aria-labelledby="lv-how-h">
      <div className="lv-intro">
        <p className="lv-eyebrow">How it works</p>
        <h2 id="lv-how-h">From Design to Delivery in Five Steps</h2>
        <p>
          A person on the team confirms measurements and price. Nothing is built
          until you approve the drawing.
        </p>
      </div>
      <ol className="lv-steps">
        {steps.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function AreasServed() {
  return (
    <section className="lv-areas" aria-labelledby="lv-areas-h">
      <h2 id="lv-areas-h">Serving Greater Las Vegas From One Showroom</h2>
      <p>
        Our showroom is a single location at {business.street} in{" "}
        {business.city}. We quote homes in each community listed beside the map
        above. Requests outside greater Las Vegas are still welcome and are
        followed up in a conversation with the team.
      </p>
    </section>
  );
}

export function Gallery() {
  return (
    <section className="lv-band" aria-labelledby="lv-gallery-h">
      <div className="lv-section">
        <div className="lv-intro">
          <p className="lv-eyebrow">Gallery</p>
          <h2 id="lv-gallery-h">Iron Doors, Glass, and Hardware Up Close</h2>
          <p>
            Photos of installed entries and display doors. See the project
            gallery for more finished homes.
          </p>
        </div>
        <div className="lv-media">
          <ul className="lv-gallery">
            {galleryImages.map((image) => (
              <li key={image.slug}>
                <Photo
                  image={image}
                  sizes="(max-width: 700px) 45vw, (max-width: 1100px) 30vw, 260px"
                />
              </li>
            ))}
          </ul>
          <div className="lv-clips">
            {clips.map((clip) => (
              <LazyClip
                className="lv-clip"
                height={clip.height}
                key={clip.src}
                label={clip.label}
                src={clip.src}
                width={clip.width}
              />
            ))}
          </div>
        </div>
        <p className="lv-more">
          <a
            className="lv-btn lv-btn-ghost"
            href="/projects"
            data-cta-location="landing_gallery_projects"
          >
            See finished projects
          </a>
        </p>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="lv-final" aria-labelledby="lv-final-h">
      <h2 id="lv-final-h">Ready to Plan Your Iron Door?</h2>
      <p>
        Tell us about your entry and we will prepare a personalized quote with
        expert guidance. Or stop by the showroom at {business.street},{" "}
        {business.city}, {business.region} {business.postalCode}.
      </p>
      <div className="lv-actions lv-actions-center">
        <a
          className="lv-btn lv-btn-light"
          data-cta="design_your_door"
          data-cta-location="landing_final"
          href="/design-your-door"
        >
          Request a Personalized Quote
        </a>
        <p className="lv-call lv-call-light">
          <span>Or call us</span>
          <TrackedPhone className="lv-call-number" location="landing_final" />
        </p>
      </div>
    </section>
  );
}
