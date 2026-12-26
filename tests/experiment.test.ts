import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { forgetSaved, forgetTracking, saveChoice } from "../lib/consent.ts";
import { joinExperiment, readVariant } from "../lib/experiment.ts";
import { fakeBrowser } from "./browser.ts";

let items: Map<string, string>;
let events: { name: string; props: Record<string, string> }[];

beforeEach(() => {
  events = [];
  items = fakeBrowser({
    plausible: (name: string, options: { props: Record<string, string> }) =>
      events.push({ name, props: options.props }),
  }).items;
  forgetTracking();
});

const loadAnalytics = async (domain?: string) => {
  delete process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (domain) process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN = domain;
  return import(`../lib/analytics.ts?${domain ?? ""}`);
};

test("chance decides between the two versions", () => {
  assert.equal(joinExperiment(0), "explore");
  assert.equal(joinExperiment(0.49), "explore");
  assert.equal(joinExperiment(0.5), "explore-and-join");
  assert.equal(joinExperiment(0.99), "explore-and-join");
});

test("the version is only saved after the visitor allowed it", () => {
  joinExperiment(0.9);
  assert.equal(items.size, 0);
  assert.equal(readVariant(), "explore-and-join");
  saveChoice("allowed");
  assert.equal(items.get("home-buttons"), "explore-and-join");
});

test("cleaning up old saved data keeps the version of this visit", () => {
  items.set("first-campaign", "{}");
  joinExperiment(0.9);
  forgetSaved();
  assert.equal(items.size, 0);
  assert.equal(readVariant(), "explore-and-join");
});

test("who declined does not take part", () => {
  saveChoice("declined");
  assert.equal(joinExperiment(0.9), null);
  assert.equal(readVariant(), null);
});

test("without analytics everyone gets the usual page", async () => {
  const { chooseHomeButtons } = await loadAnalytics();
  assert.equal(chooseHomeButtons(), "explore");
  assert.equal(readVariant(), null);
});

test("a visitor is counted once and joins carry the version", async () => {
  const { chooseHomeButtons, trackJoinDiscord } = await loadAnalytics("site");
  const variant = chooseHomeButtons();
  assert.equal(chooseHomeButtons(), variant);
  trackJoinDiscord();
  assert.deepEqual(events, [
    { name: "Home Buttons Shown", props: { home_buttons: variant } },
    { name: "Join Discord", props: { home_buttons: variant } },
  ]);
});
