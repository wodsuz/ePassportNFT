import assert from "node:assert/strict";
import { test } from "node:test";
import { fakeBrowser } from "./browser.ts";

const load = (name: string) => import(`../lib/offer.ts?${name}`);
const reader = { path: "/how-to/sell-an-nft", seconds: 60, read: 0.9 };

test("the offer waits until someone has read most of a guide", async () => {
  fakeBrowser();
  const { offerFits } = await load("wait");
  assert.ok(offerFits(reader));
  assert.ok(offerFits({ ...reader, path: "/tr/how-to/sell-an-nft" }));
  assert.ok(!offerFits({ ...reader, seconds: 5 }));
  assert.ok(!offerFits({ ...reader, read: 0.3 }));
});

test("the offer stays away from other pages", async () => {
  fakeBrowser();
  const { offerFits } = await load("pages");
  for (const path of ["/", "/tr", "/how-to", "/contact", "/privacy", "/tr/terms"]) {
    assert.ok(!offerFits({ ...reader, path }), path);
  }
});

test("the offer is not repeated, also on a later visit", async () => {
  const { items } = fakeBrowser();
  const first = await load("first");
  first.rememberOffer();
  assert.ok(!first.offerFits(reader));
  assert.equal(items.get("offer-seen"), "yes");

  const later = await load("later");
  assert.ok(!later.offerFits(reader));
});

test("the offer is not repeated when storage is blocked", async () => {
  fakeBrowser({ localStorage: undefined });
  const { offerFits, rememberOffer } = await load("blocked");
  assert.ok(offerFits(reader));
  rememberOffer();
  assert.ok(!offerFits(reader));
});
