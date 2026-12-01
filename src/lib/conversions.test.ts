import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildFbc,
  DEFAULT_LEAD_VALUE,
  DEFAULT_META_PIXEL_ID,
  formTypeFor,
  geoFromServiceArea,
  isShopUrl,
  leadValue,
  metaPixelId,
  phoneDigitsForHash,
  toE164,
} from "./conversions";

describe("buildFbc", () => {
  it("keeps an existing _fbc cookie", () => {
    assert.equal(buildFbc("fb.1.1700000000000.AbC", "ignored", 1), "fb.1.1700000000000.AbC");
  });

  it("builds fb.1.<ms>.<fbclid> when the cookie is missing", () => {
    assert.equal(buildFbc("", "Click.Id-1", 1_700_000_000_000), "fb.1.1700000000000.Click.Id-1");
  });

  it("returns empty when neither cookie nor fbclid is present", () => {
    assert.equal(buildFbc("  ", "", 99), "");
  });
});

describe("toE164 / phoneDigitsForHash", () => {
  it("formats a 10-digit US number", () => {
    assert.equal(toE164("(725) 302-1391"), "+17253021391");
    assert.equal(phoneDigitsForHash("(725) 302-1391"), "17253021391");
  });

  it("keeps an 11-digit number that already has the country code", () => {
    assert.equal(toE164("17253021391"), "+17253021391");
  });

  it("returns empty for too-short input", () => {
    assert.equal(toE164("555-0100"), "");
    assert.equal(phoneDigitsForHash("555-0100"), "");
  });
});

describe("formTypeFor", () => {
  it("maps catalog and contact, and everything else to quote", () => {
    assert.equal(formTypeFor("catalog"), "catalog");
    assert.equal(formTypeFor("contact"), "contact");
    assert.equal(formTypeFor("quote"), "quote");
    assert.equal(formTypeFor("custom_door"), "quote");
    assert.equal(formTypeFor("entry_planner"), "quote");
  });
});

describe("leadValue / metaPixelId", () => {
  it("defaults lead value to 0", () => {
    assert.equal(leadValue({}), DEFAULT_LEAD_VALUE);
    assert.equal(leadValue({ NEXT_PUBLIC_LEAD_VALUE: "" }), 0);
    assert.equal(leadValue({ NEXT_PUBLIC_LEAD_VALUE: "0" }), 0);
  });

  it("reads a numeric lead value and rejects junk", () => {
    assert.equal(leadValue({ NEXT_PUBLIC_LEAD_VALUE: "500" }), 500);
    assert.equal(leadValue({ NEXT_PUBLIC_LEAD_VALUE: "nope" }), 0);
    assert.equal(leadValue({ NEXT_PUBLIC_LEAD_VALUE: "-1" }), 0);
  });

  it("defaults the Meta pixel to the single Artistic Entrances id", () => {
    assert.equal(metaPixelId({}), DEFAULT_META_PIXEL_ID);
    assert.equal(metaPixelId({ NEXT_PUBLIC_META_PIXEL_ID: "854613723553225" }), "854613723553225");
    assert.equal(metaPixelId({ NEXT_PUBLIC_META_PIXEL_ID: "not-a-pixel" }), DEFAULT_META_PIXEL_ID);
  });
});

describe("isShopUrl / geoFromServiceArea", () => {
  it("recognizes artisticentrances.shop links", () => {
    assert.equal(isShopUrl("https://artisticentrances.shop"), true);
    assert.equal(isShopUrl("https://www.artisticentrances.shop/products/x"), true);
    assert.equal(isShopUrl("https://artisticentrances.co"), false);
  });

  it("fills Las Vegas geo only for in-area ZIPs", () => {
    assert.deepEqual(geoFromServiceArea(true), { city: "las vegas", state: "nv" });
    assert.deepEqual(geoFromServiceArea(false), { city: "", state: "" });
  });
});
