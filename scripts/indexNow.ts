// Tells search engines which pages changed. Run "npm run indexnow" right after
// the site is online; see README.md for the key it needs.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import {
  changedUrls,
  fingerprint,
  indexNowMessage,
  isKey,
  type Fingerprints,
} from "../lib/indexNow.ts";
import { siteUrl } from "../lib/site.ts";

const root = new URL("../", import.meta.url);
const memory = new URL(".indexnow.json", root);

const key = process.env.INDEXNOW_KEY;

const run = async () => {
  if (!isKey(key)) {
    return "INDEXNOW_KEY is not set, so nothing was sent.";
  }

  const now: Fingerprints = {};
  const sitemap = readFileSync(new URL("out/sitemap.xml", root), "utf8");
  for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const page = new URL(url).pathname.slice(1) || "index";
    now[url] = fingerprint(
      readFileSync(new URL(`out/${page}.html`, root), "utf8")
    );
  }
  const before: Fingerprints = existsSync(memory)
    ? JSON.parse(readFileSync(memory, "utf8"))
    : {};
  const urls = changedUrls(before, now);
  if (urls.length === 0) return "No page changed, so nothing was sent.";

  const message = indexNowMessage(key, urls);
  const proof = await fetch(message.keyLocation);
  if (!proof.ok || (await proof.text()).trim() !== key) {
    throw new Error(
      `${siteUrl} does not show the key yet. Give the Worker the same INDEXNOW_KEY first.`
    );
  }

  const answer = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(message),
  });
  if (!answer.ok) throw new Error(`IndexNow answered ${answer.status}.`);

  writeFileSync(memory, JSON.stringify(now, null, 2));
  return `Sent ${urls.length} changed addresses.`;
};

try {
  console.log(await run());
} catch (error) {
  console.error((error as Error).message);
  process.exitCode = 1;
}
