// Runs by itself after "npm run build" and adds the files that are made from the
// texts of the site: a sharing picture for every page, the feeds and the files
// people can download.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { ImageResponse } from "next/og.js";
import {
  checklistPath,
  checklistText,
  costLog,
  costLogPath,
} from "../lib/checklist.ts";
import { feed, feedPath } from "../lib/feed.ts";
import { languages } from "../lib/language.ts";
import { pictures } from "../lib/pictures.ts";
import { siteName, siteUrl } from "../lib/site.ts";

const root = new URL("../", import.meta.url);
const passport = readFileSync(
  new URL("public/assets/hpPoster.svg", root)
).toString("base64");

const box = (style: object, children: unknown) => ({
  type: "div",
  props: { style, children },
});

/** The name of the site, the title of the page and a passport. */
const drawing = (title: string) =>
  box(
    {
      display: "flex",
      width: "100%",
      height: "100%",
      backgroundColor: "#fff",
      color: "#202020",
    },
    [
      {
        type: "img",
        props: {
          src: `data:image/svg+xml;base64,${passport}`,
          width: 1120,
          height: 630,
          style: { position: "absolute", left: 370, top: 0 },
        },
      },
      box(
        {
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 620,
          padding: 64,
        },
        [
          box({ fontSize: 36 }, siteName),
          box({ fontSize: 64, lineHeight: 1.15 }, title),
          box({ fontSize: 24, color: "#075985" }, new URL(siteUrl).host),
        ]
      ),
    ]
  );

mkdirSync(new URL("out/pictures/", root), { recursive: true });
for (const { name, title } of pictures) {
  const picture = new ImageResponse(drawing(title) as any, {
    width: 1200,
    height: 630,
  });
  writeFileSync(
    new URL(`out/pictures/${name}`, root),
    Buffer.from(await picture.arrayBuffer())
  );
}

for (const language of languages) {
  writeFileSync(new URL(`out${feedPath(language)}`, root), feed(language));

  const checklist = new URL(`out${checklistPath(language)}`, root);
  mkdirSync(new URL("./", checklist), { recursive: true });
  writeFileSync(checklist, checklistText(language));
  writeFileSync(new URL(`out${costLogPath(language)}`, root), costLog(language));
}

console.log(
  `Added ${pictures.length} sharing pictures, ${languages.length} feeds and ${
    languages.length * 2
  } downloads.`
);
