import assert from "node:assert/strict";
import { test } from "node:test";
import { trackFirstUse } from "../lib/analytics.ts";
import { readCampaign, saveCampaign } from "../lib/campaign.ts";
import { readChoice, saveChoice } from "../lib/consent.ts";
import { fakeBrowser } from "./browser.ts";

test("the choice is kept and can be withdrawn", () => {
  fakeBrowser();
  assert.equal(readChoice(), null);
  saveChoice("declined");
  assert.equal(readChoice(), "declined");
  saveChoice(null);
  assert.equal(readChoice(), null);
});

test("nothing is saved before the visitor allowed it", () => {
  const { items } = fakeBrowser();
  saveChoice(null);
  saveCampaign("?utm_source=x");
  trackFirstUse();
  assert.equal(items.size, 0);
  assert.deepEqual(readCampaign(), { utm_source: "x" });

  saveChoice("allowed");
  assert.deepEqual(
    [...items.keys()].sort(),
    ["first-campaign", "first-use", "tracking-choice"]
  );
});

test("after a refusal the campaign is forgotten", () => {
  const { items } = fakeBrowser();
  saveChoice("allowed");
  saveCampaign("?utm_source=x");
  saveChoice("declined");
  saveCampaign("?utm_source=x");
  assert.deepEqual([...items.keys()], ["tracking-choice"]);
  assert.deepEqual(readCampaign(), {});
});
