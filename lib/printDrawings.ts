import type { Language } from "./language.ts";
import { printPath, type PrintName } from "./print.ts";
import { qrCode } from "./qrCode.ts";
import { absoluteUrl, siteName, siteUrl } from "./site.ts";

const texts = {
  en: {
    about: ["Digital passports to collect,", "on Ethereum.", "Minting is not open yet."],
    designs: "Scan to see the designs",
    flyerTitle: ["Before you buy", "an NFT: five checks"],
    checks: [
      "Open the website from a link you trust.",
      "Compare the contract address.",
      "Look at real sales, not at asking prices.",
      "Add the network fee to the price.",
      "Understand what you sign, or reject it.",
    ],
    checklist: ["The full checklist,", "free to print.", "No email address", "needed."],
    sender: "By ePassport: digital passports to collect, on Ethereum.",
    notice: "Minting is not open yet. Not a travel document.",
    sticker: "Digital passports to collect",
  },
  tr: {
    about: ["Ethereum'da toplanan", "dijital pasaportlar.", "Mint henüz açılmadı."],
    designs: "Tasarımları görün",
    flyerTitle: ["NFT almadan önce", "beş kontrol"],
    checks: [
      "Siteye güvendiğiniz bağlantıdan girin.",
      "Sözleşme adresini karşılaştırın.",
      "İstenen fiyata değil, satışlara bakın.",
      "Ağ ücretini fiyata ekleyin.",
      "Anlamadığınız isteği imzalamayın.",
    ],
    checklist: ["Listenin tamamı", "ücretsiz.", "E-posta adresi", "gerekmez."],
    sender: "ePassport: Ethereum'da toplanan dijital pasaportlar.",
    notice: "Mint henüz açılmadı. Seyahat belgesi değildir.",
    sticker: "Toplanan dijital pasaportlar",
  },
};

const text = (
  x: number,
  y: number,
  size: number,
  content: string,
  extra = ""
) => `<text x="${x}" y="${y}" font-size="${size}"${extra}>${content}</text>`;

const lines = (
  x: number,
  y: number,
  size: number,
  contents: string[],
  extra = ""
) =>
  contents
    .map((content, i) =>
      text(x, Number((y + i * size * 1.4).toFixed(2)), size, content, extra)
    )
    .join("\n");

const BOLD = ' font-weight="700"';
const CENTERED = ' text-anchor="middle"';

const code = (address: string, x: number, y: number, size: number) => {
  const grid = qrCode(address);
  const squares = grid.flatMap((row, r) =>
    row.flatMap((dark, c) => (dark ? [`M${c} ${r}h1v1h-1z`] : []))
  );
  return `<path transform="translate(${x} ${y}) scale(${
    size / grid.length
  })" shape-rendering="crispEdges" d="${squares.join("")}"/>`;
};

/** Sizes are in millimetres. Around each code stays an empty edge. */
const drawings: Record<
  PrintName,
  {
    width: number;
    height: number;
    draw: (language: Language, address: string) => string[];
  }
> = {
  card: {
    width: 85,
    height: 55,
    draw: (language, address) => [
      text(7, 17, 8, "ePassport", BOLD),
      lines(7, 25, 2.7,texts[language].about),
      code(address, 52, 8, 27),
      text(65.5, 40.5, 2.1, texts[language].designs, CENTERED),
      text(7, 48, 2.5, new URL(siteUrl).host),
    ],
  },
  flyer: {
    width: 105,
    height: 148,
    draw: (language, address) => [
      lines(7, 18, 8, texts[language].flyerTitle, BOLD),
      ...texts[language].checks.map((check, i) =>
        [
          text(7, 44 + i * 8.5, 3.8, String(i + 1), BOLD),
          text(13, 44 + i * 8.5, 3.8, check),
        ].join("\n")
      ),
      code(address, 7, 88, 38),
      lines(52, 98, 4, texts[language].checklist),
      text(7, 134, 2.7, texts[language].sender),
      text(7, 138.5, 2.7, texts[language].notice),
      text(7, 143, 2.7, new URL(siteUrl).host),
    ],
  },
  sticker: {
    width: 50,
    height: 50,
    draw: (language, address) => [
      code(address, 9, 5, 32),
      text(25, 43.5, 4.5, "ePassport", BOLD + CENTERED),
      text(25, 47, 2.2, texts[language].sticker, CENTERED),
    ],
  },
};

/** A draft for the printer, as an SVG file in its real size. */
export const printDrawing = (name: PrintName, language: Language) => {
  const { width, height, draw } = drawings[name];
  const address = absoluteUrl(printPath(name, language));
  return `${[
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}mm" height="${height}mm" viewBox="0 0 ${width} ${height}" font-family="Outfit, Arial, sans-serif" fill="#202020">`,
    `<title>${siteName}, ${name} (${language}): ${address}</title>`,
    `<rect width="${width}" height="${height}" fill="#fff"/>`,
    ...draw(language, address),
    "</svg>",
  ].join("\n")}\n`;
};

/** File in docs/marketing/print. */
export const printFile = (name: PrintName, language: Language) =>
  `${name}-${language}.svg`;
