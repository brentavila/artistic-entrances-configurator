/**
 * Shared conversion constants and pure helpers used by the browser pixel,
 * Google Ads tags, Meta CAPI, and the n8n lead payload. Nothing here talks
 * to the network or throws.
 */

/** The one Meta pixel for artisticentrances.co and the Shopify store. */
export const DEFAULT_META_PIXEL_ID = "854613723553225";

/** New Google Ads account. Never hardcode the retired AW-17928892397 tag. */
export const GOOGLE_ADS_ACCOUNT = "AW-18607414142";

export const LEAD_CURRENCY = "USD";
export const DEFAULT_LEAD_VALUE = 0;

export const SHOP_ORIGIN = "https://artisticentrances.shop";
export const SHOP_HOST_RE = /^https?:\/\/(www\.)?artisticentrances\.shop(\/|$)/i;

export type FormType = "quote" | "catalog" | "contact";

export type EnvLike = Record<string, string | undefined>;

/** Lead value sent with Ads, Meta Lead, GA4 generate_lead, and CAPI/MP. */
export function leadValue(env: EnvLike = process.env): number {
  const raw = env.NEXT_PUBLIC_LEAD_VALUE;
  if (raw == null || raw.trim() === "") return DEFAULT_LEAD_VALUE;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? n : DEFAULT_LEAD_VALUE;
}

export function metaPixelId(env: EnvLike = process.env): string {
  const raw = (env.NEXT_PUBLIC_META_PIXEL_ID || env.META_PIXEL_ID || DEFAULT_META_PIXEL_ID).trim();
  return /^\d{5,20}$/.test(raw) ? raw : DEFAULT_META_PIXEL_ID;
}

export function ga4MeasurementId(env: EnvLike = process.env): string {
  return (
    env.GA4_MEASUREMENT_ID ||
    env.NEXT_PUBLIC_GA4_ID ||
    "G-4CTB6N724J"
  ).trim();
}

/** quote / catalog / contact. Designer and planner quotes both map to quote. */
export function formTypeFor(leadType: string): FormType {
  if (leadType === "catalog") return "catalog";
  if (leadType === "contact") return "contact";
  return "quote";
}

/**
 * Meta `_fbc` cookie, or `fb.1.<unix_ms>.<fbclid>` when the cookie is missing
 * but the click id is known (ad blockers, ITP, first landing).
 */
export function buildFbc(fbc: string, fbclid: string, now = Date.now()): string {
  const existing = fbc.trim();
  if (existing) return existing;
  const clickId = fbclid.trim();
  if (!clickId) return "";
  return `fb.1.${now}.${clickId}`;
}

/** US-first E.164 (`+1…`). Empty when there aren't enough digits. */
export function toE164(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  if (digits.length > 10) return `+${digits}`;
  return "";
}

/** Digits-only phone with country code, the input Meta hashes. */
export function phoneDigitsForHash(phone: string): string {
  const e164 = toE164(phone);
  return e164 ? e164.slice(1) : "";
}

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function normalizeName(value: string): string {
  return value.trim().toLowerCase();
}

export function isShopUrl(href: string): boolean {
  return SHOP_HOST_RE.test(href);
}

/** City / state for CAPI when the form only collected a ZIP. */
export function geoFromServiceArea(inArea: boolean): { city: string; state: string } {
  return inArea ? { city: "las vegas", state: "nv" } : { city: "", state: "" };
}
