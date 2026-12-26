import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { readCampaign, saveCampaign } from "../lib/campaign.ts";
import { forgetTracking, saveChoice } from "../lib/consent.ts";
import { fakeBrowser } from "./browser.ts";

let items: Map<string, string>;

beforeEach(() => {
  items = fakeBrowser().items;
  forgetTracking();
});

test("the first campaign is kept when a later one arrives", () => {
  saveCampaign("?utm_source=x&utm_medium=social&other=1");
  saveCampaign("?utm_source=google");
  assert.deepEqual(readCampaign(), { utm_source: "x", utm_medium: "social" });
});

test("a visit without tags saves nothing", () => {
  saveCampaign("?page=2");
  assert.equal(items.size, 0);
  assert.deepEqual(readCampaign(), {});
});

test("long tags are shortened", () => {
  saveCampaign(`?utm_source=${"x".repeat(500)}`);
  assert.equal(readCampaign().utm_source.length, 100);
});

test("damaged or blocked storage is ignored", () => {
  saveChoice("allowed");
  items.set("first-campaign", "{broken");
  assert.deepEqual(readCampaign(), {});

  fakeBrowser({ localStorage: undefined });
  assert.doesNotThrow(() => saveCampaign("?utm_source=x"));
});
