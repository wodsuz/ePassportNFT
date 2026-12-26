import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { cardStyle, nextCard, swipeStep } from "../lib/cards.ts";
import { helpQuestions } from "../lib/help.ts";
import { resources } from "../lib/resources.ts";
import { shareOnXUrl } from "../lib/share.ts";
import { absoluteUrl } from "../lib/site.ts";
import { breadcrumbData, helpData } from "../lib/structuredData.ts";

const read = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the sitemap lists exactly the public pages", () => {
  const pages = readdirSync(new URL("../pages", import.meta.url))
    .filter((file) => file.endsWith(".tsx") && !/^(_|404)/.test(file))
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

test("pages cannot use the camera, microphone or location", () => {
  assert.match(
    read("public/_headers"),
    /^  Permissions-Policy: camera=\(\), microphone=\(\), geolocation=\(\)/m
  );
});

test("pages are checked again soon and hashed files are kept", () => {
  const [pages, hashed, assets] = Array.from(
    read("public/_headers").matchAll(/^  Cache-Control: (.*)$/gm),
    (match) => match[1]
  );
  assert.ok(pages.includes("max-age=300, must-revalidate"));
  assert.ok(hashed.includes("immutable"));
  assert.ok(assets.includes("max-age=86400"));
  // Without this the rule for all pages would be added to the other two.
  assert.equal(read("public/_headers").match(/^  ! Cache-Control$/gm)!.length, 2);
});

test("the example file names every setting and holds no value", () => {
  const used = new Set<string>();
  for (const folder of ["lib", "components", "pages"]) {
    const files = readdirSync(new URL(`../${folder}`, import.meta.url), {
      recursive: true,
    }).map(String);
    for (const file of files.filter((name) => /\.tsx?$/.test(name))) {
      const code = read(`${folder}/${encodeURI(file.replaceAll("\\", "/"))}`);
      for (const [, name] of code.matchAll(/process\.env\.(\w+)/g)) {
        used.add(name);
      }
    }
  }

  const lines = read(".env.example")
    .split(/\r?\n/)
    .filter((line) => line && !line.startsWith("#"));
  assert.deepEqual(lines.sort(), [...used].map((name) => `${name}=`).sort());
});

test("the help page data holds every question", () => {
  assert.equal(helpData(helpQuestions).mainEntity.length, helpQuestions.length);
});

test("breadcrumbs are numbered and have full addresses", () => {
  const { itemListElement } = breadcrumbData([
    { name: "Home", path: "/" },
    { name: "Help", path: "/help" },
  ]);
  assert.deepEqual(
    itemListElement.map(({ position, item }) => [position, item]),
    [
      [1, absoluteUrl("/")],
      [2, absoluteUrl("/help")],
    ]
  );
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
