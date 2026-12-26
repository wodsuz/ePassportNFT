import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { siteUrl } from "../lib/site.ts";

// Checks the pages as visitors get them, so it needs "npm run build" first.
const out = new URL("../out/", import.meta.url);
const skip = existsSync(out) ? false : "no build found";
const pages = skip
  ? []
  : readdirSync(out, { recursive: true })
      .map((file) => String(file).replaceAll("\\", "/"))
      .filter((file) => file.endsWith(".html"));

const checkPages = (check: (html: string, page: string) => void) => {
  assert.ok(pages.includes("index.html"));
  for (const page of pages) check(readFileSync(new URL(page, out), "utf8"), page);
};

test("every page has one main heading", { skip }, () => {
  checkPages((html, page) =>
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, page)
  );
});

test("every description has 50 to 170 characters", { skip }, () => {
  checkPages((html, page) => {
    const text = html.match(/<meta name="description" content="([^"]*)"/)![1];
    assert.ok(text.length >= 50 && text.length <= 170, `${page}: ${text.length}`);
  });
});

test("every image reserves its space", { skip }, () => {
  checkPages((html, page) => {
    for (const [image] of html.matchAll(/<img[^>]*>/g)) {
      assert.match(image, / width="\d+"/, page);
      assert.match(image, / height="\d+"/, page);
    }
  });
});

test("every page describes itself and links to others", { skip }, () => {
  checkPages((html, page) => {
    const links = new Set(html.match(/<a [^>]*href="\/[^"#]*"/g));
    assert.ok(links.size >= 3, page);
    if (page === "404.html") return;

    const data = Array.from(
      html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/g),
      (match) => JSON.parse(match[1])
    );
    assert.ok(data.some((item) => item["@type"] === "WebPage"), page);
    assert.equal(
      data.some((item) => item["@type"] === "BreadcrumbList"),
      html.includes('aria-label="Breadcrumbs"'),
      page
    );
  });
});

test("every page has at least 120 words of text", { skip }, () => {
  checkPages((html, page) => {
    if (page === "404.html") return;
    const words = html
      .replace(/^.*<body[^>]*>/s, "")
      .replace(/<(script|style)[\s\S]*?<\/\1>/g, " ")
      .replace(/<[^>]*>/g, " ")
      .match(/[\p{L}\d]+/gu)!;
    assert.ok(words.length >= 120, `${page}: ${words.length}`);
  });
});

test("every link and button has a name", { skip }, () => {
  checkPages((html, page) => {
    for (const [, tag, attributes, content] of html.matchAll(
      /<(a|button)\s([^>]*)>(.*?)<\/\1>/gs
    )) {
      const text = content.replace(/<[^>]*>/g, "").trim();
      assert.ok(text || attributes.includes("aria-label="), `${page}: ${tag}`);
    }
  });
});

test("the sharing image of every page exists", { skip }, () => {
  checkPages((html, page) => {
    const image = html.match(/<meta property="og:image" content="([^"]*)"/)![1];
    assert.ok(image.startsWith(`${siteUrl}/`), page);
    assert.ok(existsSync(new URL(image.slice(siteUrl.length + 1), out)), page);
  });
});
