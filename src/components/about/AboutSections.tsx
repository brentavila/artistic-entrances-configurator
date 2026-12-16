import { AboutImg } from "@/components/about/AboutImg";
import { aboutImages } from "@/components/about/media";
import { LazyClip } from "@/components/LazyClip";
import { TrackedPhone } from "@/components/TrackedPhone";
import "@/styles/about.css";

export function AboutHero() {
  return (
    <section className="ab-hero" aria-labelledby="ab-hero-heading">
      <div className="ab-hero-inner">
        <div className="ab-hero-copy">
          <p className="ab-eyebrow">Las Vegas, Nevada</p>
          <h1 id="ab-hero-heading">About Artistic Entrances</h1>
          <p className="ab-hero-lede">
            Custom iron entry doors, designed with you and confirmed by our Las
            Vegas showroom before anything is built.
          </p>
          <div className="ab-actions">
            <a
              className="ab-btn ab-btn-gold"
              data-cta="design_your_door"
              data-cta-location="about_hero"
              href="/design-your-door"
            >
              Design your door
            </a>
            <TrackedPhone className="ab-btn ab-btn-ghost" location="about_hero" />
          </div>
        </div>
        <figure className="ab-hero-figure">
          <AboutImg
            className="ab-hero-img"
            image={aboutImages.lion}
            priority
            sizes="(min-width: 900px) 40vw, 92vw"
          />
          <figcaption>Finished door on a display frame</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function WhatWeMake() {
  return (
    <section className="ab-section ab-intro" aria-labelledby="ab-make-heading">
      <p className="ab-eyebrow">What we make</p>
      <h2 id="ab-make-heading">A Door You Can Point To, Then Every Detail</h2>
      <div className="ab-intro-cols">
        <p>
          Artistic Entrances makes custom iron entry doors for luxury homes.
          Most projects begin with a photo from the gallery. The designer
          records the glass type, handle, and finish, so the person who calls
          you already knows what you selected.
        </p>
        <p>
          Clear, frosted, rain, and Aquatex glass are the standard choices. The
          preview illustrates the glass and finish on the door photo, and
          handles are shown beside it.
        </p>
      </div>
    </section>
  );
}

const sizesTile = "(min-width: 900px) 25vw, 50vw";

export function CraftGallery() {
  return (
    <section className="ab-section" aria-labelledby="ab-craft-heading">
      <p className="ab-eyebrow">Craftsmanship</p>
      <h2 id="ab-craft-heading">Iron, Glass, and Scrollwork Up Close</h2>
      <p className="ab-lede">
        Finished doors on display frames, with the details that set iron doors
        apart.
      </p>
      <div className="ab-gallery">
        <figure className="ab-tile ab-tile-tall">
          <AboutImg image={aboutImages.peacockSingle} sizes={sizesTile} />
          <figcaption>Finished door on a display frame</figcaption>
        </figure>
        <figure className="ab-tile">
          <AboutImg image={aboutImages.hammered} sizes={sizesTile} />
          <figcaption>Hammered glass and scrollwork detail</figcaption>
        </figure>
        <figure className="ab-tile">
          <AboutImg image={aboutImages.rosette} sizes={sizesTile} />
          <figcaption>Scrollwork and rosette detail</figcaption>
        </figure>
        <figure className="ab-tile">
          <AboutImg image={aboutImages.archedTransom} sizes={sizesTile} />
          <figcaption>Arched transom with scrollwork</figcaption>
        </figure>
        <figure className="ab-tile">
          <AboutImg image={aboutImages.modern} sizes={sizesTile} />
          <figcaption>Modern fluted design on a display frame</figcaption>
        </figure>
        <figure className="ab-tile">
          <AboutImg image={aboutImages.scrollwork} sizes={sizesTile} />
          <figcaption>Tall scrollwork panel over textured glass</figcaption>
        </figure>
        <figure className="ab-tile ab-tile-last">
          <AboutImg image={aboutImages.circles} sizes={sizesTile} />
          <figcaption>Circular frames around frosted glass</figcaption>
        </figure>
      </div>
    </section>
  );
}

const specs = [
  {
    title: "Steel",
    copy: "Heavy 12-gauge steel, finished with spray paint. Some designs add an aluminum skin for weather resistance.",
  },
  {
    title: "Sizes",
    copy: "Sizes are made for the opening, including sizes outside the standard set.",
  },
  {
    title: "Iron and glass",
    copy: "Solid iron, with glass inserts on the designs that use them.",
  },
  {
    title: "Scrollwork",
    copy: "Scrollwork on wrought-iron styles is formed from 5/8-inch steel.",
  },
  {
    title: "Glass",
    copy: "Dual-pane tempered glass is standard. Triple-pane hurricane impact glass is available when the opening needs it.",
  },
  { title: "Locks", copy: "High-security lock hardware." },
  {
    title: "Insulation",
    copy: "Two layers of insulation for temperature and sound.",
  },
  {
    title: "Warranty",
    copy: "A five-year warranty covers manufacturing defects.",
  },
  {
    title: "Installation",
    copy: "Have the door installed by a professional, and leave about an inch and a half of clearance so it swings freely.",
  },
];

export function BuildSpecs() {
  return (
    <section className="ab-band" aria-labelledby="ab-specs-heading">
      <div className="ab-section">
        <p className="ab-eyebrow">How the doors are built</p>
        <h2 id="ab-specs-heading">What Goes Into Every Door</h2>
        <dl className="ab-specs">
          {specs.map((spec) => (
            <div className="ab-spec" key={spec.title}>
              <dt>{spec.title}</dt>
              <dd>{spec.copy}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function InPlace() {
  return (
    <section className="ab-section ab-inplace" aria-labelledby="ab-place-heading">
      <div className="ab-inplace-copy">
        <p className="ab-eyebrow">In place</p>
        <h2 id="ab-place-heading">See How a Door Sits in a Home</h2>
        <p className="ab-lede">
          Two installed entries and two short clips show the handles, glass,
          and scrollwork at a closer distance.
        </p>
        <figure className="ab-tile ab-tile-photo">
          <AboutImg image={aboutImages.installed} sizes="(min-width: 900px) 30vw, 80vw" />
          <figcaption>Installed entry with a gold-tone pull</figcaption>
        </figure>
      </div>
      <div className="ab-clips">
        <figure className="ab-clip">
          <LazyClip
            height={850}
            label="Close-up of a gold-tone pull handle and deadbolt on a dark iron door"
            src="/showroom/video/gold-handle-closeup.mp4"
            width={478}
          />
          <figcaption>Gold-tone pull handle detail</figcaption>
        </figure>
        <figure className="ab-clip">
          <LazyClip
            height={832}
            label="Close-up of a scrollwork iron door panel and twisted handle"
            src="/showroom/video/scroll-door-closeup-pan.mp4"
            width={464}
          />
          <figcaption>Scrollwork panel and twisted handle</figcaption>
        </figure>
      </div>
    </section>
  );
}

const audiences = [
  {
    title: "Homeowners",
    copy: "Bring a photo of the current entry or your plans. The team reviews swing, threshold, and hardware prep with you.",
  },
  {
    title: "Builders",
    copy: "Request a quote for a new-construction opening and have measurements confirmed before production.",
  },
  {
    title: "Contractors",
    copy: "Send plans and opening sizes. Delivery and installation options are confirmed for each Las Vegas project.",
  },
  {
    title: "Designers",
    copy: "Start from a gallery door and tailor glass, handle, and finish to the architecture of the home.",
  },
];

export function WhoWeWorkWith() {
  return (
    <section className="ab-section" aria-labelledby="ab-who-heading">
      <p className="ab-eyebrow">Who we work with</p>
      <h2 id="ab-who-heading">Homeowners, Builders, Contractors, and Designers</h2>
      <ul className="ab-who">
        {audiences.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section className="ab-cta" aria-labelledby="ab-cta-heading">
      <div className="ab-cta-inner">
        <h2 id="ab-cta-heading">Ready to Design Your Door?</h2>
        <p>
          Pick a door, choose the glass, handle, and finish, and send a quote
          request. The showroom confirms measurements and price before
          anything is built.
        </p>
        <div className="ab-actions ab-actions-center">
          <a
            className="ab-btn ab-btn-gold"
            data-cta="design_your_door"
            data-cta-location="about_closing"
            href="/design-your-door"
          >
            Design your door
          </a>
          <TrackedPhone className="ab-btn ab-btn-ghost" location="about_closing" />
        </div>
      </div>
    </section>
  );
}
