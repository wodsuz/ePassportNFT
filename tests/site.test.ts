import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { cardStyle, nextCard, swipeStep } from "../lib/cards.ts";
import { helpQuestions } from "../lib/help.ts";
import { resources } from "../lib/resources.ts";
import { shareOnXUrl } from "../lib/share.ts";
import { absoluteUrl } from "../lib/site.ts";
import { helpData } from "../lib/structuredData.ts";

const read = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the sitemap lists exactly the public pages", () => {
  const pages = readdirSync(new URL("../pages", import.meta.url))
    .filter((file) => file.endsWith(".tsx") && !file.startsWith("_"))
    .map((file) => `/${file.replace(/(index)?\.tsx$/, "")}`);
  const expected = [
    ...pages,
    "/resources",
    ...resources.map(({ slug }) => `/resources/${slug}`),
  ].map(absoluteUrl);

  const listed = Array.from(
    read("public/sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g),
    (match) => match[1]
  );
  assert.deepEqual(listed.sort(), expected.sort());
});

test("robots.txt links to the sitemap", () => {
  assert.ok(
    read("public/robots.txt").includes(
      `Sitemap: ${absoluteUrl("/sitemap.xml")}`
    )
  );
});

test("the security policy allows the visit counter and only reports", () => {
  const headers = read("public/_headers");
  const policy = headers.match(/Content-Security-Policy-Report-Only: (.*)/)![1];
  for (const directive of ["script-src", "connect-src"]) {
    const rule = policy.split("; ").find((part) => part.startsWith(directive))!;
    assert.ok(rule.includes("https://ai-project-manager.ongun-demirag.workers.dev"));
  }
  assert.ok(policy.includes("report-uri /csp-report"));
});

test("the help page data holds every question", () => {
  assert.equal(helpData(helpQuestions).mainEntity.length, helpQuestions.length);
});

test("a shared post contains the text and the page", () => {
  const url = new URL(shareOnXUrl("Fees & prices", "https://example.com/a?b=1"));
  assert.equal(url.searchParams.get("text"), "Fees & prices");
  assert.equal(url.searchParams.get("url"), "https://example.com/a?b=1");
});

test("the card stack shows the active card on top and starts again", () => {
  assert.equal(cardStyle(2, 2, 16).zIndex, 16);
  assert.ok(cardStyle(3, 2, 16).zIndex < 16);
  assert.ok(cardStyle(1, 2, 16).transform.includes("translate3d(-7.25%"));
  assert.equal(nextCard(15, 16), 0);
  assert.equal(swipeStep(-100), 1);
  assert.equal(swipeStep(100), -1);
  assert.equal(swipeStep(5), 0);
});
