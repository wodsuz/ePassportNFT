import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { cardStyle, nextCard, swipeStep } from "../lib/cards.ts";
import { helpQuestions } from "../lib/help.ts";
import { guides, help, sections } from "../lib/guides.ts";
import {
  englishPath,
  languages,
  localPath,
  pathLanguage,
} from "../lib/language.ts";
import { shareOnXUrl } from "../lib/share.ts";
import { absoluteUrl } from "../lib/site.ts";
import { breadcrumbData, helpData } from "../lib/structuredData.ts";

const read = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

/** Page files in a folder, without the error pages. */
const pageFiles = (folder: string) =>
  readdirSync(new URL(`../${folder}`, import.meta.url), { recursive: true })
    .map((file) => String(file).replaceAll("\\", "/"))
    .filter((file) => file.endsWith(".tsx") && !/^(_|404)/.test(file));

const englishFiles = pageFiles("pages").filter((file) => !file.startsWith("tr/"));

test("the sitemap lists exactly the public pages", () => {
  const pages = englishFiles
    .filter((file) => !file.includes("["))
    .map((file) => `/${file.replace(/\/?(index)?\.tsx$/, "")}`);
  const english = [
    ...pages,
    ...sections.flatMap((section) =>
      guides.en[section].map(({ slug }) => `/${section}/${slug}`)
    ),
  ];
  const expected = languages.flatMap((language) =>
    english.map((path) => absoluteUrl(localPath(path, language)))
  );

  const listed = Array.from(
    read("public/sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g),
    (match) => match[1]
  );
  assert.deepEqual(listed.sort(), expected.sort());
});

test("every page, guide and answer has a Turkish version", () => {
  assert.deepEqual(pageFiles("pages/tr").sort(), englishFiles.sort());
  for (const section of sections) {
    const [english, turkish] = [guides.en[section], guides.tr[section]];
    assert.deepEqual(
      turkish.map(({ slug, sections }) => [slug, sections.length]),
      english.map(({ slug, sections }) => [slug, sections.length])
    );
    for (const { title } of turkish) {
      assert.ok(!english.some((guide) => guide.title === title), title);
    }
  }
  assert.equal(help.tr.length, help.en.length);
});

test("addresses switch between the languages", () => {
  assert.equal(localPath("/", "tr"), "/tr");
  assert.equal(localPath("/help", "tr"), "/tr/help");
  assert.equal(localPath("/help", "en"), "/help");
  assert.equal(englishPath("/tr"), "/");
  assert.equal(englishPath("/tr/help"), "/help");
  assert.equal(englishPath("/travel"), "/travel");
  assert.equal(pathLanguage("/tr/how-to/[slug]"), "tr");
  assert.equal(pathLanguage("/travel"), "en");
});

test("robots.txt links to the sitemap", () => {
  assert.ok(
    read("public/robots.txt").includes(
      `Sitemap: ${absoluteUrl("/sitemap.xml")}`
    )
  );
});

test("llms.txt describes the site and only links to public pages", () => {
  const text = read("public/llms.txt");
  assert.match(text, /^# ePassport NFT\r?\n\r?\n> /);
  const links = Array.from(text.matchAll(/\]\((.*?)\)/g), (match) => match[1]);
  assert.ok(links.length >= 5);
  const sitemap = read("public/sitemap.xml");
  for (const link of links) assert.ok(sitemap.includes(`<loc>${link}</loc>`), link);
});

test("security.txt names a contact page of this site and an end date", () => {
  const text = read("public/.well-known/security.txt");
  assert.ok(text.includes(`Contact: ${absoluteUrl("/contact")}`));
  assert.ok(
    text.includes(`Canonical: ${absoluteUrl("/.well-known/security.txt")}`)
  );
  assert.ok(Date.parse(text.match(/^Expires: (.*)$/m)![1]) > 0);
});

test("other sites cannot keep a hold on our window", () => {
  assert.match(
    read("public/_headers"),
    /^  Cross-Origin-Opener-Policy: same-origin$/m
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
