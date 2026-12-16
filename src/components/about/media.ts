// Image data from data/media-manifest.json. Widths and heights are the real
// file dimensions so the browser can reserve space before the image loads.
export type AboutImage = {
  slug: string;
  alt: string;
  small: { width: number; height: number };
  large: { width: number; height: number };
};

export const aboutImages = {
  lion: {
    slug: "lion-medallion-double-door",
    alt: "Double iron entry door with lion-head medallions, gold-tone scrollwork and a Greek-key border",
    small: { width: 640, height: 853 },
    large: { width: 1200, height: 1600 },
  },
  hammered: {
    slug: "hammered-glass-scroll-closeup",
    alt: "Close-up of black iron scrollwork behind hammered textured glass",
    small: { width: 640, height: 1138 },
    large: { width: 900, height: 1600 },
  },
  rosette: {
    slug: "scrollwork-rosette-closeup",
    alt: "Close-up of iron scrollwork and a metal rosette on a door",
    small: { width: 640, height: 1138 },
    large: { width: 900, height: 1600 },
  },
  peacockSingle: {
    slug: "peacock-single-door-sidelite",
    alt: "Single iron door with a peacock motif in scrollwork and amber glass, plus a narrow sidelite",
    small: { width: 640, height: 853 },
    large: { width: 960, height: 1280 },
  },
  archedTransom: {
    slug: "arched-double-door-transom",
    alt: "Round-top double iron door with scrollwork transom and curved glass panels",
    small: { width: 640, height: 853 },
    large: { width: 960, height: 1280 },
  },
  scrollwork: {
    slug: "scrollwork-single-door",
    alt: "Single iron door with a tall scrollwork panel over textured glass",
    small: { width: 640, height: 853 },
    large: { width: 960, height: 1280 },
  },
  circles: {
    slug: "circle-pattern-double-door",
    alt: "Double iron door with interlocking circular frames around frosted glass",
    small: { width: 640, height: 853 },
    large: { width: 960, height: 1280 },
  },
  modern: {
    slug: "modern-fluted-door-wood-band",
    alt: "Modern black door with vertical fluted panels, a wood-tone band and a long vertical pull handle",
    small: { width: 640, height: 853 },
    large: { width: 1200, height: 1600 },
  },
  installed: {
    slug: "installed-entry-gold-handle",
    alt: "Open iron entry door with scrollwork and a gold-tone handle on a stucco home with arched transom and sidelights",
    small: { width: 640, height: 1138 },
    large: { width: 900, height: 1600 },
  },
  pivot: {
    slug: "pivot-door-open-dusk",
    alt: "Large pivot glass door standing open at a stucco home entry at dusk",
    small: { width: 640, height: 1138 },
    large: { width: 900, height: 1600 },
  },
} satisfies Record<string, AboutImage>;

export function srcSet(image: AboutImage) {
  return `/showroom/${image.slug}-640.webp ${image.small.width}w, /showroom/${image.slug}-1280.webp ${image.large.width}w`;
}
