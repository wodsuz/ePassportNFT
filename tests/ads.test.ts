import assert from "node:assert/strict";
import { test } from "node:test";
import { fakeBrowser } from "./browser.ts";

process.env.NEXT_PUBLIC_GOOGLE_ADS_ID = "AW-TEST";
process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL = "label";
const { loadGoogleAds, readAdChoice, reportAdConversion, saveAdChoice } =
  await import("../lib/ads.ts");

test("no conversion is sent before the tag is loaded", () => {
  const { window } = fakeBrowser();
  reportAdConversion();
  assert.equal(window.dataLayer, undefined);
});

test("the tag is loaded once and receives the conversion", () => {
  const { window, scripts } = fakeBrowser();
  loadGoogleAds();
  loadGoogleAds();
  assert.deepEqual(
    scripts.map(({ src }) => src),
    ["https://www.googletagmanager.com/gtag/js?id=AW-TEST"]
  );

  reportAdConversion();
  assert.deepEqual(Array.from(window.dataLayer.at(-1)), [
    "event",
    "conversion",
    { send_to: "AW-TEST/label" },
  ]);
});

test("the choice about ad cookies is kept and can be withdrawn", () => {
  fakeBrowser();
  assert.equal(readAdChoice(), null);
  saveAdChoice("declined");
  assert.equal(readAdChoice(), "declined");
  saveAdChoice(null);
  assert.equal(readAdChoice(), null);
});
