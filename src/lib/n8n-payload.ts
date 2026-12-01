/**
 * Stable field names forwarded to the n8n quote webhook after a lead is
 * validated. The original form fields (name, email, door, photos, …) stay on
 * the FormData; this map is merged on top so attribution and conversion ids
 * always use cleaned server values.
 */
import {
  LEAD_CURRENCY,
  leadValue as envLeadValue,
} from "./conversions";
import { trackingFormFields, type LeadTracking } from "./lead-tracking";

export type N8nConversionInput = {
  tracking: LeadTracking;
  eventId: string;
  fbp: string;
  fbc: string;
  ip: string;
  userAgent: string;
  sourceUrl: string;
  leadValue?: number;
};

function compactStrings(value: Record<string, string>) {
  const out: Record<string, string> = {};
  for (const [key, item] of Object.entries(value)) {
    if (item) out[key] = item;
  }
  return out;
}

/** Attribution, click ids, GA ids, Meta cookies, and conversion metadata. */
export function n8nDeliveryFields(input: N8nConversionInput): Record<string, string> {
  const value = input.leadValue ?? envLeadValue();
  return compactStrings({
    ...trackingFormFields(input.tracking),
    event_id: input.eventId,
    fbp: input.fbp,
    fbc: input.fbc,
    client_ip: input.ip,
    user_agent: input.userAgent,
    event_source_url: input.sourceUrl,
    lead_value: String(value),
    currency: LEAD_CURRENCY,
  });
}

/** Field names Brent / n8n should expect on every quote webhook. */
export const N8N_CONVERSION_FIELD_NAMES = [
  "event_id",
  "fbp",
  "fbc",
  "client_ip",
  "user_agent",
  "event_source_url",
  "lead_value",
  "currency",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "msclkid",
  "landing_page",
  "referrer",
  "touch_timestamp",
  "first_utm_source",
  "first_utm_medium",
  "first_utm_campaign",
  "first_utm_content",
  "first_utm_term",
  "first_gclid",
  "first_gbraid",
  "first_wbraid",
  "first_fbclid",
  "first_msclkid",
  "first_landing_page",
  "first_referrer",
  "first_timestamp",
  "first_touch",
  "last_touch",
  "ga_client_id",
  "ga_session_id",
] as const;
