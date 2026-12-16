import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { emptyTracking, type LeadTracking } from "./lead-tracking";
import { n8nDeliveryFields } from "./n8n-payload";

function tracking(partial: Partial<LeadTracking> = {}): LeadTracking {
  return {
    ...emptyTracking(),
    lastTouch: {
      source: "google",
      medium: "cpc",
      campaign: "iron-doors",
      content: "ad1",
      term: "iron door",
      landingPage: "/design-your-door",
      referrer: "google.com",
      date: "2026-12-01",
    },
    firstTouch: {
      source: "facebook",
      medium: "paid_social",
      campaign: "prospecting",
      content: "",
      term: "",
      landingPage: "/",
      referrer: "facebook.com",
      date: "2026-11-01",
    },
    clickIds: {
      gclid: "Cj0last",
      gbraid: "",
      wbraid: "",
      fbclid: "IwARlast",
      msclkid: "",
    },
    firstClickIds: {
      gclid: "",
      gbraid: "",
      wbraid: "",
      fbclid: "IwARfirst",
      msclkid: "",
    },
    gaClientId: "123.456",
    gaSessionId: "789",
    ...partial,
  };
}

describe("n8nDeliveryFields", () => {
  it("forwards first/last touch, click ids, GA client id, fbp/fbc, and event_id", () => {
    const fields = n8nDeliveryFields({
      tracking: tracking(),
      eventId: "evt-lead-12345678",
      fbp: "fb.1.1700000000000.123",
      fbc: "fb.1.1700000000001.IwARlast",
      ip: "203.0.113.10",
      userAgent: "TestAgent/1.0",
      sourceUrl: "https://artisticentrances.co/design-your-door",
      leadValue: 0,
    });

    assert.equal(fields.event_id, "evt-lead-12345678");
    assert.equal(fields.fbp, "fb.1.1700000000000.123");
    assert.equal(fields.fbc, "fb.1.1700000000001.IwARlast");
    assert.equal(fields.client_ip, "203.0.113.10");
    assert.equal(fields.user_agent, "TestAgent/1.0");
    assert.equal(fields.event_source_url, "https://artisticentrances.co/design-your-door");
    assert.equal(fields.lead_value, "0");
    assert.equal(fields.currency, "USD");
    assert.equal(fields.utm_source, "google");
    assert.equal(fields.utm_medium, "cpc");
    assert.equal(fields.utm_campaign, "iron-doors");
    assert.equal(fields.gclid, "Cj0last");
    assert.equal(fields.fbclid, "IwARlast");
    assert.equal(fields.first_utm_source, "facebook");
    assert.equal(fields.first_fbclid, "IwARfirst");
    assert.equal(fields.ga_client_id, "123.456");
    assert.equal(fields.landing_page, "/design-your-door");
    assert.equal(fields.referrer, "google.com");
  });

  it("omits empty values so n8n does not store blanks", () => {
    const fields = n8nDeliveryFields({
      tracking: emptyTracking(),
      eventId: "evt-lead-12345678",
      fbp: "",
      fbc: "",
      ip: "",
      userAgent: "",
      sourceUrl: "",
    });
    assert.equal(fields.event_id, "evt-lead-12345678");
    assert.equal(fields.lead_value, "0");
    assert.equal(fields.gclid, undefined);
    assert.equal(fields.fbp, undefined);
  });
});
