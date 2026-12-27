// Draws the card, the flyer and the sticker with their QR codes. Run it again
// with "npm run print" after a change of the address or the texts.
import { mkdirSync, writeFileSync } from "node:fs";
import { languages } from "../lib/language.ts";
import { printNames } from "../lib/print.ts";
import { printDrawing, printFile } from "../lib/printDrawings.ts";

const folder = new URL("../docs/marketing/print/", import.meta.url);
mkdirSync(folder, { recursive: true });
for (const language of languages) {
  for (const name of printNames) {
    const file = printFile(name, language);
    writeFileSync(new URL(file, folder), printDrawing(name, language));
    console.log(`docs/marketing/print/${file}`);
  }
}
