import manifest from "../../data/media-manifest.json";
import { business } from "@/lib/business";

/* Copy and media for /las-vegas-iron-doors. Facts come from business.ts, the
   published About page, and the media manifest. No prices, promotions, or
   ratings beyond what the repo already publishes. */

export const lvTitle = "Custom Iron Doors in Las Vegas, NV";
export const lvFullTitle = `${lvTitle} | ${business.name}`;
export const lvDescription = `Handcrafted custom iron doors designed for your Las Vegas home. Visit our showroom at ${business.street}, or call ${business.phoneDisplay} for a personalized quote.`;

export const lvH1 = "Custom Iron Doors in Las Vegas";
export const lvSubhead =
  "Handcrafted iron entry doors designed for your home. Visit our Las Vegas showroom or request a personalized quote with expert guidance.";

export const lvCapsule = `${business.name} is a Las Vegas showroom for custom, handcrafted iron entry doors. Each door is designed for your home, with craftsmanship and security built in. Visit us at ${business.street}, or call ${business.phoneDisplay} to get a personalized quote with expert guidance.`;

type ManifestFile = { file: string; width: number; height: number };
type ManifestEntry = { slug: string; kind: string; alt: string; files: ManifestFile[] };

export type LvImage = {
  slug: string;
  alt: string;
  src: string;
  srcLarge: string;
  width: number;
  height: number;
  largeWidth: number;
  largeHeight: number;
};

export function lvImage(slug: string): LvImage {
  const entry = (manifest as ManifestEntry[]).find((e) => e.slug === slug && e.kind === "image");
  if (!entry) throw new Error(`Missing media manifest entry: ${slug}`);
  const [small, large] = entry.files;
  return {
    slug,
    alt: entry.alt,
    src: `/showroom/${small.file}`,
    srcLarge: `/showroom/${large.file}`,
    width: small.width,
    height: small.height,
    largeWidth: large.width,
    largeHeight: large.height,
  };
}

export const heroImage = lvImage("installed-entry-gold-handle");

export type StyleCard = {
  title: string;
  copy: string;
  image: LvImage;
  tag: "Installed" | "Display door";
};

export const doorStyles: StyleCard[] = [
  {
    title: "Double doors",
    copy: "A pair of doors gives a wide entry real presence. Scrollwork, medallions, and glass can be planned around your elevation.",
    image: lvImage("lion-medallion-double-door"),
    tag: "Display door",
  },
  {
    title: "Arched tops",
    copy: "An arched opening or transom calls for a door cut to the curve. Measurements decide what can be built.",
    image: lvImage("arched-scroll-double-door"),
    tag: "Display door",
  },
  {
    title: "Single doors with scrollwork",
    copy: "Scrollwork over textured or amber glass keeps light in the foyer. Choose the handle and finish that suit the home.",
    image: lvImage("scrollwork-single-door"),
    tag: "Display door",
  },
  {
    title: "Modern and pivot designs",
    copy: "Clean lines, fluted panels, and large pivot doors for contemporary homes. The team confirms what fits your opening.",
    image: lvImage("modern-fluted-door-wood-band"),
    tag: "Display door",
  },
];

export const whyIron = [
  {
    title: "Presence at the front door",
    copy: "Desert light, stucco, stone, and wide elevations reward an entry with real weight. Iron holds decorative metal and a large glass lite in one frame.",
  },
  {
    title: "Steel construction and lock hardware",
    copy: "The published build specification lists heavy 12-gauge steel and high-security lock hardware. Specific details for your door are confirmed in your quote.",
  },
  {
    title: "Glass for light and privacy",
    copy: "Clear glass keeps the view. Frosted, rain, and Aquatex glass add privacy while still bringing in light, which matters on west-facing Las Vegas entries.",
  },
  {
    title: "Planned for heat",
    copy: "Metal conducts heat, so glass, insulation, and finish all matter. The specification lists dual-pane tempered glass and two layers of insulation. Ask the team how your exposure affects the choices.",
  },
];

export const steps = [
  {
    title: "Browse the gallery",
    copy: "Look through the catalog and project photos, or visit the showroom, to find a door style you like.",
  },
  {
    title: "Design your door",
    copy: "Record the glass, handle, finish, lock, screen, sidelights, and jamb in the design form.",
  },
  {
    title: "Get a personalized quote",
    copy: "The team contacts you about measurements and pricing. Greater Las Vegas requests can receive a mockup of the selected door.",
  },
  {
    title: "Approve the drawing",
    copy: "You approve the drawing, and the showroom confirms measurements and price, before anything is built.",
  },
  {
    title: "Build and delivery",
    copy: "Production usually runs 8 to 16 weeks after the drawing is approved. White-glove delivery and professional installation are available by request.",
  },
];

export const galleryImages: LvImage[] = [
  lvImage("pivot-door-open-dusk"),
  lvImage("brown-double-door-smart-lock"),
  lvImage("circle-pattern-double-door"),
  lvImage("gold-pull-scroll-door"),
  lvImage("peacock-single-door-sidelite"),
  lvImage("hammered-glass-scroll-closeup"),
];

export const clips = [
  {
    src: "/showroom/video/gold-handle-closeup.mp4",
    label: "Close-up of a gold-tone pull handle and deadbolt on a dark iron door",
    width: 478,
    height: 850,
  },
  {
    src: "/showroom/video/pivot-door-new-construction.mp4",
    label: "Black pivot door with horizontal glass slats in a new-construction wall",
    width: 576,
    height: 1024,
  },
];
