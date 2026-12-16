import { TrackedPhone } from "@/components/TrackedPhone";

/** Mobile-only bar pinned to the bottom of the viewport: call and quote. */
export function StickyBar() {
  return (
    <div className="lv-bar" role="region" aria-label="Call or request a quote">
      <TrackedPhone className="lv-bar-call" location="landing_sticky_bar" />
      <a
        className="lv-bar-quote"
        data-cta="design_your_door"
        data-cta-location="landing_sticky_bar"
        href="/design-your-door"
      >
        Get a Quote
      </a>
    </div>
  );
}
