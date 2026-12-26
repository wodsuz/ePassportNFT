import assert from "node:assert/strict";
import { test } from "node:test";
import { consentRecord } from "../lib/newsletter.ts";

const load = async (form?: string, unsubscribe?: string) => {
  delete process.env.NEXT_PUBLIC_NEWSLETTER_FORM_URL;
  delete process.env.NEXT_PUBLIC_NEWSLETTER_UNSUBSCRIBE_URL;
  if (form) process.env.NEXT_PUBLIC_NEWSLETTER_FORM_URL = form;
  if (unsubscribe) {
    process.env.NEXT_PUBLIC_NEWSLETTER_UNSUBSCRIBE_URL = unsubscribe;
  }
  const settings = await import(
    `../lib/newsletter.ts?${form ?? ""}|${unsubscribe ?? ""}`
  );
  return settings.newsletterEnabled as boolean;
};

test("the account learns what someone agreed to, and where", () => {
  assert.deepEqual(
    consentRecord(["I agree. I can", "unsubscribe"], "/tr/how-to/sell-an-nft?utm_source=x#a"),
    {
      consent_text: "I agree. I can unsubscribe.",
      consent_page: "/tr/how-to/sell-an-nft",
      language: "tr",
    }
  );
});

test("sign-up needs a secure form and an unsubscribe page", async () => {
  const form = "https://example.com/form";
  const unsubscribe = "https://example.com/unsubscribe";
  assert.equal(await load(), false);
  assert.equal(await load(form), false);
  assert.equal(await load(undefined, unsubscribe), false);
  assert.equal(await load("http://example.com/form", unsubscribe), false);
  assert.equal(await load(form, unsubscribe), true);
});
