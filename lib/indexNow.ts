import { createHash } from "node:crypto";
import { siteUrl } from "./site.ts";

/** Fingerprint of what each address showed when it was last sent. */
export type Fingerprints = Record<string, string>;

/** Same form as the search engines ask for. */
export const isKey = (key: string | undefined): key is string =>
  !!key && /^[A-Za-z0-9-]{8,128}$/.test(key);

/**
 * Fingerprint of the title, the description and the text of a page. File names
 * of scripts and styles change with every build, so they do not count.
 */
export const fingerprint = (html: string) => {
  const title = html.match(/<title>[^<]*/)?.[0] ?? "";
  const description =
    html.match(/<meta name="description" content="[^"]*/)?.[0] ?? "";
  const text = html
    .replace(/^.*?<body[^>]*>/s, "")
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ");
  return createHash("sha256")
    .update([title, description, text].join("\n"))
    .digest("hex");
};

/** Addresses that are new, changed or gone since the last time. */
export const changedUrls = (before: Fingerprints, now: Fingerprints) =>
  [...new Set([...Object.keys(before), ...Object.keys(now)])].filter(
    (url) => before[url] !== now[url]
  );

/** The message for IndexNow, which passes it on to the search engines. */
export const indexNowMessage = (key: string, urlList: string[]) => ({
  host: new URL(siteUrl).host,
  key,
  keyLocation: `${siteUrl}/${key}.txt`,
  urlList,
});
