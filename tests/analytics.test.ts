import assert from "node:assert/strict";
import { test } from "node:test";
import {
  trackFirstUse,
  trackJoinDiscord,
  trackSignUp,
  trackVisitOpensea,
} from "../lib/analytics.ts";
import { saveCampaign } from "../lib/campaign.ts";
import { fakeBrowser } from "./browser.ts";

const recordEvents = () => {
  const events: { name: string; props: Record<string, string> }[] = [];
  fakeBrowser({
    plausible: (name: string, options: { props: Record<string, string> }) =>
      events.push({ name, props: options.props }),
  });
  return events;
};

test("each key step is recorded under its own name", () => {
  const events = recordEvents();
  trackJoinDiscord();
  trackSignUp();
  trackVisitOpensea();
  assert.deepEqual(
    events.map(({ name }) => name),
    ["Join Discord", "Sign Up", "Visit OpenSea"]
  );
});

test("the first use is recorded once", () => {
  const events = recordEvents();
  trackFirstUse();
  trackFirstUse();
  assert.deepEqual(
    events.map(({ name }) => name),
    ["First Use"]
  );
});

test("a sign-up carries the campaign of the first visit", () => {
  const events = recordEvents();
  saveCampaign("?utm_source=x&utm_campaign=launch");
  trackJoinDiscord();
  assert.deepEqual(events[0].props, {
    utm_source: "x",
    utm_campaign: "launch",
  });
});

test("nothing breaks when no analytics is loaded", () => {
  fakeBrowser();
  assert.doesNotThrow(trackJoinDiscord);
  assert.doesNotThrow(trackFirstUse);
});
