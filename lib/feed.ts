import { guides, sections } from "./guides.ts";
import { localPath, type Language } from "./language.ts";
import { absoluteUrl, siteName } from "./site.ts";

const descriptions: Record<Language, string> = {
  en: "New guides about NFT passports, wallets and costs.",
  tr: "NFT pasaportları, cüzdanlar ve ücretler hakkında yeni rehberler.",
};

export const feedPath = (language: Language) => localPath("/feed.xml", language);

const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** RSS feed with every guide in one language, the newest first. */
export const feed = (language: Language) => {
  const items = sections
    .flatMap((section) =>
      guides[language][section].map((guide) => ({
        ...guide,
        url: absoluteUrl(localPath(`/${section}/${guide.slug}`, language)),
      }))
    )
    .sort((a, b) => b.published.localeCompare(a.published))
    .map(
      ({ title, description, published, url }) => `    <item>
      <title>${escape(title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(published).toUTCString()}</pubDate>
      <description>${escape(description)}</description>
    </item>`
    );

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${siteName}</title>
    <link>${absoluteUrl(localPath("/", language))}</link>
    <description>${descriptions[language]}</description>
    <language>${language}</language>
    <atom:link href="${absoluteUrl(feedPath(language))}" rel="self" type="application/rss+xml"/>
${items.join("\n")}
  </channel>
</rss>
`;
};
