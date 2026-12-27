import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { languages, localPath } from "../lib/language.ts";
import { plans } from "../lib/prices.ts";
import { turkish } from "../lib/tr/texts.ts";

const out = new URL("../out/", import.meta.url);
const skip = existsSync(out) ? false : "no build found";

test("the prices page names the price, the audience and what is included", { skip }, () => {
  for (const language of languages) {
    const page = `${localPath("/pricing", language).slice(1)}.html`;
    const html = readFileSync(new URL(page, out), "utf8").replaceAll("&#x27;", "'");
    for (const { name, price, audience, included } of plans) {
      assert.ok(included.length >= 3, name);
      for (const text of [name, price, audience, ...included]) {
        assert.ok(html.includes(language === "tr" ? turkish[text] : text), `${page}: ${text}`);
      }
    }
  }
});
