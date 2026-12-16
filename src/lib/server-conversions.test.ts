import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { describe, it } from "node:test";
import {
  cleanEventId,
  cleanFbCookie,
  ga4Payload,
  hashed,
  hashedEmail,
  hashedPhone,
  metaPayload,
  resolvedFbc,
  sha256Hex,
  type ServerLead,
} from "./server-conversions";

const sha = (value: string) => createHash("sha256").update(value).digest("hex");

const lead: ServerLead = {
  eventId: "evt-lead-12345678",
  leadType: "quote",
  email: "Ada@Example.COM",
  phone: "(725) 555-0100",
  firstName: "Ada",
  lastName: "Lovelace",
  zip: "89101-1234",
  city: "las vegas",
  state: "nv",
  sourceUrl: "https://artisticentrances.co/design-your-door",
  ip: "203.0.113.10",
  userAgent: "TestAgent/1.0",
  fbp: "fb.1.1700000000000.123",
  fbc: "",
  fbclid: "IwAR0testFbclid",
  gaClientId: "123456789.1700000000",
  gaSessionId: "1700000001",
  doorId: "website-images-1",
  value: 0,
  serviceArea: "Greater Las Vegas",
};

describe("hashing", () => {
  it("lowercases and sha256-hashes email, names, zip, city, state, country", () => {
    assert.equal(sha256Hex("ada@example.com"), sha("ada@example.com"));
    assert.deepEqual(hashedEmail("Ada@Example.COM"), [sha("ada@example.com")]);
    assert.deepEqual(hashed("Las Vegas"), [sha("las vegas")]);
    assert.deepEqual(hashed("NV"), [sha("nv")]);
    assert.deepEqual(hashed("US"), [sha("us")]);
  });

  it("hashes phones as digits with a US country code", () => {
    assert.deepEqual(hashedPhone("(725) 555-0100"), [sha("17255550100")]);
    assert.deepEqual(hashedPhone("+1 (725) 555-0100"), [sha("17255550100")]);
    assert.equal(hashedPhone("555-0100"), undefined);
  });
});

describe("fbc builder", () => {
  it("prefers the cookie and otherwise builds fb.1.<ts>.<fbclid>", () => {
    assert.equal(resolvedFbc({ fbc: "fb.1.1.keep", fbclid: "x" }, 9), "fb.1.1.keep");
    assert.equal(resolvedFbc({ fbc: "", fbclid: "IwAR0testFbclid" }, 42), "fb.1.42.IwAR0testFbclid");
  });

  it("accepts only well-formed _fbp / _fbc cookies", () => {
    assert.equal(cleanFbCookie("fb.1.1700000000000.123"), "fb.1.1700000000000.123");
    assert.equal(cleanFbCookie("not-a-cookie"), "");
  });
});

describe("metaPayload", () => {
  it("sends a website Lead with hashed PII, fbc fallback, and event_id", () => {
    const payload = metaPayload(lead, 1_700_000_000_000);
    const event = payload.data[0];
    assert.equal(event.event_name, "Lead");
    assert.equal(event.event_id, "evt-lead-12345678");
    assert.equal(event.action_source, "website");
    assert.equal(event.event_source_url, lead.sourceUrl);
    assert.deepEqual(event.user_data.em, [sha("ada@example.com")]);
    assert.deepEqual(event.user_data.ph, [sha("17255550100")]);
    assert.deepEqual(event.user_data.fn, [sha("ada")]);
    assert.deepEqual(event.user_data.ln, [sha("lovelace")]);
    assert.deepEqual(event.user_data.zp, [sha("89101")]);
    assert.deepEqual(event.user_data.ct, [sha("las vegas")]);
    assert.deepEqual(event.user_data.st, [sha("nv")]);
    assert.deepEqual(event.user_data.country, [sha("us")]);
    assert.equal(event.user_data.client_ip_address, "203.0.113.10");
    assert.equal(event.user_data.client_user_agent, "TestAgent/1.0");
    assert.equal(event.user_data.fbp, lead.fbp);
    assert.equal(event.user_data.fbc, "fb.1.1700000000000.IwAR0testFbclid");
    assert.equal(event.custom_data.value, 0);
    assert.equal(event.custom_data.currency, "USD");
    assert.equal(event.custom_data.form_type, "quote");
  });
});

describe("ga4Payload", () => {
  it("sends lead_received on the visitor client_id with event_id and value 0", () => {
    const payload = ga4Payload(lead, 1_700_000_000_000);
    assert.equal(payload.client_id, "123456789.1700000000");
    assert.equal(payload.events[0].name, "lead_received");
    assert.equal(payload.events[0].params.event_id, lead.eventId);
    assert.equal(payload.events[0].params.lead_value, 0);
    assert.equal(payload.events[0].params.form_type, "quote");
    assert.equal(payload.events[0].params.service_area, "Greater Las Vegas");
  });
});

describe("cleanEventId", () => {
  it("keeps browser ids and replaces junk", () => {
    assert.equal(cleanEventId("evt-lead-12345678"), "evt-lead-12345678");
    assert.match(cleanEventId("nope"), /^[0-9a-f-]{36}$/i);
  });
});
