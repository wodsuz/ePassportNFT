import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { feed, feedPath } from "../lib/feed.ts";
import { guides, sections } from "../lib/guides.ts";
import { languages, localPath } from "../lib/language.ts";
import { completeGuidePath, siteUrl } from "../lib/site.ts";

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

test("every guide starts with a short answer that can be quoted", { skip }, () => {
  for (const language of languages) {
    for (const section of sections) {
      for (const { slug, answer } of guides[language][section]) {
        const path = localPath(`/${section}/${slug}`, language).slice(1);
        assert.ok(answer.length >= 60 && answer.length <= 320, `${path}: ${answer.length}`);
        const html = readFileSync(new URL(`${path}.html`, out), "utf8");
        const first = html
          .slice(html.indexOf("</h1>"))
          .match(/<p[^>]*>(.*?)<\/p>/s)![1]
          .replaceAll("&#x27;", "'");
        assert.equal(first, answer, path);
      }
    }
  }
});

test("every page links to the complete guide", { skip }, () => {
  checkPages((html, page) => {
    const path = localPath(completeGuidePath, page.startsWith("tr") ? "tr" : "en");
    assert.ok(html.includes(`href="${path}"`), page);
  });
});

test("every link inside the site leads to something", { skip }, () => {
  checkPages((html, page) => {
    for (const [, path] of html.matchAll(/<a [^>]*?href="(\/[^"#?]*)/g)) {
      const file = decodeURI(path.slice(1)) || "index";
      assert.ok(
        pages.includes(`${file}.html`) || existsSync(new URL(file, out)),
        `${page}: ${path}`
      );
    }
    for (const [, id] of html.matchAll(/<a [^>]*?href="#([^"]+)"/g)) {
      assert.ok(html.includes(` id="${id}"`), `${page}: #${id}`);
    }
  });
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
      /aria-label="(Breadcrumbs|Sayfa yolu)"/.test(html),
      page
    );
  });
});

test("every page names its language and links to its other versions", { skip }, () => {
  checkPages((html, page) => {
    const language = page === "tr.html" || page.startsWith("tr/") ? "tr" : "en";
    assert.match(html, new RegExp(`<html[^>]* lang="${language}"`), page);
    if (page === "404.html") return;

    const versions = Array.from(
      html.matchAll(/<link rel="alternate" hrefLang="([^"]*)" href="([^"]*)"/g)
    );
    assert.deepEqual(
      versions.map((match) => match[1]),
      ["en", "tr", "x-default"],
      page
    );
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)![1];
    const own = versions.find((match) => match[1] === language)!;
    assert.equal(own[2], canonical, page);
    for (const [, , url] of versions) {
      const path = new URL(url).pathname.slice(1) || "index";
      assert.ok(pages.includes(`${path}.html`), url);
    }
  });
});

test("links on a Turkish page stay in Turkish", { skip }, () => {
  checkPages((html, page) => {
    if (page !== "tr.html" && !page.startsWith("tr/")) return;
    for (const [link, path] of html.matchAll(/<a [^>]*?href="(\/[^"]*)"[^>]*>/g)) {
      if (path.startsWith("/assets/")) continue;
      assert.ok(/^\/tr(\/|$)/.test(path) || link.includes('hrefLang="en"'), `${page}: ${link}`);
    }
  });
});

test("every page has enough text", { skip }, () => {
  checkPages((html, page) => {
    if (page === "404.html") return;
    const words = html
      .replace(/^.*<body[^>]*>/s, "")
      .replace(/<(script|style)[\s\S]*?<\/\1>/g, " ")
      .replace(/<[^>]*>/g, " ")
      .match(/[\p{L}\d]+/gu)!;
    // Turkish says the same with fewer, longer words.
    const least = page.startsWith("tr") ? 90 : 120;
    assert.ok(words.length >= least, `${page}: ${words.length}`);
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

test("every page has its own sharing image", { skip }, () => {
  const seen = new Set<string>();
  checkPages((html, page) => {
    const image = html.match(/<meta property="og:image" content="([^"]*)"/)![1];
    assert.ok(image.startsWith(`${siteUrl}/`), page);
    assert.ok(existsSync(new URL(image.slice(siteUrl.length + 1), out)), page);
    if (page === "404.html") return;
    assert.ok(!seen.has(image), `${page}: ${image}`);
    seen.add(image);
  });
});

test("the home page counts the real guides and shows no other number", { skip }, () => {
  const { resources, "how-to": howTo, glossary } = guides.en;
  for (const page of ["index.html", "tr.html"]) {
    const html = readFileSync(new URL(page, out), "utf8");
    const section = html.match(/<section[^>]* id="numbers">.*?<\/section>/s)![0];
    assert.deepEqual(
      Array.from(section.matchAll(/<strong>(.*?)<\/strong>/g), (match) => Number(match[1])),
      [resources.length + howTo.length, glossary.length],
      page
    );
  }
});

test("the feeds list every guide and are linked from the pages", { skip }, () => {
  for (const language of languages) {
    const text = readFileSync(new URL(`.${feedPath(language)}`, out), "utf8");
    assert.equal(text, feed(language));
    for (const section of sections) {
      for (const { slug } of guides[language][section]) {
        const path = localPath(`/${section}/${slug}`, language);
        assert.ok(text.includes(`<link>${siteUrl}${path}</link>`), path);
      }
    }
    assert.ok(!text.includes("Invalid Date"));
  }
  checkPages((html, page) => {
    const language = page.startsWith("tr") ? "tr" : "en";
    assert.ok(html.includes(`href="${feedPath(language)}"`), page);
  });
});
