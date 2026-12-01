/**
 * Shared conversion constants and pure helpers used by the browser pixel,
 * Google Ads tags, Meta CAPI, and the n8n lead payload. Nothing here talks
 * to the network or throws.
 */
import { isGreaterLasVegasZip, zip5 } from "./service-area";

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

export type LeadUserDataInput = {
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  zip?: string;
};

export type LeadAddress = {
  first_name?: string;
  last_name?: string;
  postal_code?: string;
  country?: string;
  city?: string;
  region?: string;
};

export type LeadUserData = {
  email?: string;
  phone_number?: string;
  address?: LeadAddress;
};

function omitEmpty<T extends Record<string, unknown>>(value: T): Partial<T> {
  const out: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value)) {
    if (item !== undefined && item !== "") out[key] = item;
  }
  return out as Partial<T>;
}

/**
 * Enhanced-conversions user_data for the generate_lead dataLayer object
 * (and gtag('set','user_data')). Empty keys are omitted. Undefined when
 * nothing usable was collected.
 */
export function compactUserData(input: LeadUserDataInput): LeadUserData | undefined {
  const email = input.email?.trim() || undefined;
  const phone_number = input.phone ? toE164(input.phone) || undefined : undefined;
  const postal_code = input.zip ? zip5(input.zip) || undefined : undefined;
  const inArea = postal_code ? isGreaterLasVegasZip(postal_code) : false;
  const address = omitEmpty({
    first_name: input.firstName?.trim() || undefined,
    last_name: input.lastName?.trim() || undefined,
    postal_code: postal_code?.length === 5 ? postal_code : undefined,
    country: "US",
    city: inArea ? "Las Vegas" : undefined,
    region: inArea ? "NV" : undefined,
  });
  // Country alone is not useful; drop address if it has no identity fields.
  if (!address.first_name && !address.last_name && !address.postal_code) {
    delete address.country;
  }
  const user_data = omitEmpty({
    email,
    phone_number,
    address: Object.keys(address).length ? address : undefined,
  });
  return Object.keys(user_data).length ? user_data : undefined;
}

/** user_data is only attached to generate_lead. Other events drop it. */
export function withLeadUserData<T extends Record<string, unknown>>(
  eventName: string,
  payload: T,
  user_data?: LeadUserData,
): T & { user_data?: LeadUserData } {
  if (eventName === "generate_lead" && user_data) return { ...payload, user_data };
  return payload;
}
