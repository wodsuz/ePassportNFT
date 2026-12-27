import { guides, sections } from "./guides.ts";
import { languages, localPath } from "./language.ts";
import { pictureName } from "./pictureName.ts";
import { turkish, type Text } from "./tr/texts.ts";

const titles: Record<string, Text> = {
  "/": "Get your virtual NFT passport.",
  "/help": "Help",
  "/pricing": "Prices",
  "/contact": "Contact",
  "/resources": "Resources",
  "/how-to": "How to",
  "/glossary": "Glossary",
  "/nft-cost-calculator": "NFT cost calculator",
  "/nft-checklist": "NFT checklist",
  "/press": "Press kit",
  "/terms": "Terms of use",
  "/privacy": "Privacy",
};

/** Every sharing picture with the title drawn on it. */
export const pictures = languages.flatMap((language) => [
  ...Object.entries(titles).map(([path, title]) => ({
    name: pictureName(localPath(path, language)),
    title: language === "tr" ? turkish[title] : title,
  })),
  ...sections.flatMap((section) =>
    guides[language][section].map(({ slug, title }) => ({
      name: pictureName(localPath(`/${section}/${slug}`, language)),
      title,
    }))
  ),
]);
