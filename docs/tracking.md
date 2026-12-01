# Conversion tracking

How artisticentrances.co talks to GTM (`GTM-TPFGF2VM`), GA4 (`G-4CTB6N724J`), Google Ads (`AW-18607414142`), and the Meta pixel (`854613723553225`). The Shopify store `artisticentrances.shop` is a cross-domain property, not a second pixel.

All browser events go through `src/lib/analytics.ts`. `MetaPixel.tsx` is the only `fbq('init')` + `PageView` for pixel `854613723553225`. Server CAPI and GA4 Measurement Protocol live in `src/lib/server-conversions.ts` and stay off until their secrets are set.

The GHL Google Ads number pool (`n8dME9VzbHSKFH2Xt4fi`) in `CallTracking.tsx` / `TrackedPhone.tsx` is unchanged.

## Before merge (GTM)

Do this in GTM-TPFGF2VM **before** this branch ships, or Meta and Ads will double-count.

1. **Pause the 4 Meta Custom HTML tags** that init or fire pixel events. The site now owns init, PageView, ViewContent, Contact, and Lead.
2. **Pause `/thank-you` tags** (and any trigger whose path is `/thank-you` or `/thank-you/`). This App Router site has no thank-you URL; leads stay on the form.
3. Keep the **Google tag** (GA4 `G-4CTB6N724J` + Ads `AW-18607414142`) and the **Conversion Linker**.
4. Confirm the Google tag's **cross-domain linker** includes `artisticentrances.co` and `artisticentrances.shop`. Links to the shop are real `<a href="https://artisticentrances.shop">` elements so the linker can append `_gl`. Do not also append `utm_*` / `gclid` in code.
5. Create the Custom Event triggers in the table below. **GTM owns Google Ads lead and phone-click conversions.** Do **not** also import GA4 `generate_lead` into Ads as a primary conversion, and do **not** set the site-side `NEXT_PUBLIC_GOOGLE_ADS_*_SEND_TO` vars.

## Event table

Every dataLayer push is `{ event, ...params }` plus a `gtag('event', name, params)` for the Google tag. `page_type` is always present. `event_id` is present on ViewContent / Contact / Lead (and the matching Meta `eventID`) so CAPI can dedupe.

| dataLayer `event` | When | Key parameters | Meta | Ads / GTM |
|---|---|---|---|---|
| `generate_lead` | `/api/quote` returned ok | `event_id`, `form_type` (`quote` \| `catalog` \| `contact`), `lead_type`, `lead_value`, `value`, `currency=USD`, `service_area`, `transaction_id` (= `event_id`), `user_data` (email, E.164 `phone_number`, `address` — only keys that have values). `user_data` is **only** on this event. | `Lead` with `eventID` | **GTM** Google Ads lead conversion on Custom Event `generate_lead`. Use `user_data` for enhanced conversions. Site-side `send_to` stays unset. |
| `contact_click` | `tel:` / `mailto:` / `sms:` / maps click | `event_id`, `method` (`phone` \| `email` \| `sms` \| `directions`), `cta_location`, `phone` (visible number on `tel:` clicks, including the GHL pool-swapped number). No `user_data`. | `Contact` with `eventID` | **GTM** phone conversion on Custom Event `contact_click` + `method` equals `phone`. Site-side `send_to` stays unset. |
| `view_item` | Door / catalog-style door view | `event_id`, `items[]` (GA4 item schema), `funnel_stage` | `ViewContent` with `eventID` | Trigger: Custom Event `view_item` if needed. |
| `configurator_step` | Designer or planner stepper | `flow` (`designer` \| `planner`), `step` / `step_name`, `step_index` | — | Trigger: Custom Event `configurator_step`. `funnel_step` still fires for existing GA4 funnels. |
| `begin_checkout` | First focus on a quote/lead form, **or** click to artisticentrances.shop | Form: `lead_type`, `funnel_stage=quote`. Shop: `checkout_type=shopify`, `destination`, `cta_location` | `InitiateCheckout` | Shop outbound: also `shop_click`. Trigger on `begin_checkout` where `checkout_type` equals `shopify`, or on `shop_click`. |
| `shop_click` | Click on a real `<a>` to artisticentrances.shop | `destination`, `cta_location`, `event_id` | — | Linker decorates the href with `_gl`. |

Designer steps: `start`, `door`, `details`, `review`, `quote`. Planner steps: `door`, `opening`, `photo`, `walk`, `quote`.

Lead value is `NEXT_PUBLIC_LEAD_VALUE` (default **0**, USD) everywhere: Meta Lead, GA4 `generate_lead`, CAPI, and Measurement Protocol. Google Ads conversions are fired in GTM from these events. Do not raise the value without owner approval.

## GTM variables to create

| Variable | Type | Reads |
|---|---|---|
| `DL - event_id` | Data Layer Variable | `event_id` |
| `DL - form_type` | Data Layer Variable | `form_type` |
| `DL - lead_value` | Data Layer Variable | `lead_value` |
| `DL - service_area` | Data Layer Variable | `service_area` |
| `DL - method` | Data Layer Variable | `method` |
| `DL - phone` | Data Layer Variable | `phone` |
| `DL - step_name` | Data Layer Variable | `step_name` |
| `DL - checkout_type` | Data Layer Variable | `checkout_type` |
| `DL - destination` | Data Layer Variable | `destination` |
| `DL - user_data` | Data Layer Variable | `user_data` (generate_lead only) |

Use `DL - event_id` as the Google Ads `transaction ID`. Wire `DL - user_data` into the Ads conversion tag's enhanced conversions. Pause leftover Meta pixel tags.

## Environment variables (Vercel)

`NEXT_PUBLIC_*` values are baked in at build time; redeploy after changing them.

| Variable | Required to fire | Notes |
|---|---|---|
| `NEXT_PUBLIC_META_PIXEL_ID` | Browser pixel | Defaults to `854613723553225` if unset. |
| `META_PIXEL_ID` | CAPI | Same id; falls back to the public var. |
| `META_CAPI_ACCESS_TOKEN` | CAPI Lead | Server only. Off when empty. |
| `META_TEST_EVENT_CODE` | CAPI test events | Remove after Events Manager testing. |
| `GA4_MEASUREMENT_ID` | Measurement Protocol | Defaults to `G-4CTB6N724J`. |
| `GA4_API_SECRET` | Measurement Protocol `lead_received` | Server only. Off when empty. Not a key event. |
| `NEXT_PUBLIC_GOOGLE_ADS_LEAD_SEND_TO` | **Leave unset** | GTM owns Ads lead conversions. Setting this would double-count. Code is inert when empty. |
| `NEXT_PUBLIC_GOOGLE_ADS_PHONE_SEND_TO` | **Leave unset** | GTM owns Ads phone conversions. Setting this would double-count. Code is inert when empty. |
| `NEXT_PUBLIC_ENHANCED_CONVERSIONS` | Optional | `1` also calls `gtag('set', 'user_data', …)`. GTM should prefer `user_data` on the `generate_lead` dataLayer event. |
| `NEXT_PUBLIC_LEAD_VALUE` | Value on all lead conversions | Default `0`. |
| `GHL_FIELD_*` | Optional GHL custom fields | See `.env.example`. Empty = skipped. |
| `N8N_QUOTE_WEBHOOK_URL` | Lead delivery | Production path. Conversions run only after this (or GHL) succeeds. |

## n8n webhook fields

`POST /api/quote` still sends the original form (name, email, phone, ZIP, door, photos, tags, summary, …). On top it sets cleaned conversion fields:

`event_id`, `fbp`, `fbc` (built as `fb.1.<ms>.<fbclid>` when the `_fbc` cookie is missing), `client_ip`, `user_agent`, `event_source_url`, `lead_value`, `currency`, first- and last-touch `utm_*`, `gclid` / `gbraid` / `wbraid` / `fbclid` / `msclkid` (and `first_*` copies), `landing_page`, `referrer`, `ga_client_id` (from `_ga`), `ga_session_id`, plus the existing interest fields.

CAPI `Lead` hashes `em`, `ph`, `fn`, `ln`, `zp`, `ct`, `st`, `country` and sends `client_ip_address`, `client_user_agent`, `fbp`, `fbc`, `event_id`, `action_source=website`. Failures are logged and never fail the quote response.

## Cross-domain

Shop links are real anchors (footer, lead-time note, designer review, FAQ mentions). GTM's Google tag linker decorates them with `_gl`. The site does not rewrite those URLs with extra `utm` or `gclid` query params.

## Related

Event dictionary, CRM tags, and funnel definitions: `docs/analytics.md`. Launch checklist: `docs/launch-runbook.md`.
