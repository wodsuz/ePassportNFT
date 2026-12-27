import { localPath, pathLanguage, englishPath, type Language } from "./language.ts";

/** Printed things, and the page that their QR code leads to. */
const pages = {
  card: "/",
  flyer: "/nft-checklist",
  sticker: "/",
};

export type PrintName = keyof typeof pages;
export const printNames = Object.keys(pages) as PrintName[];

/**
 * Address in the QR code. It is only used in print, so each visit to it is
 * someone who scanned the code. Never change one that has been printed.
 */
export const printPath = (name: PrintName, language: Language) =>
  localPath(`/${name}`, language);

/** Where an address from a QR code leads to, or nothing for other addresses. */
export const printTarget = (path: string) => {
  const name = printNames.find((name) => englishPath(path) === `/${name}`);
  if (!name) return null;
  const page = localPath(pages[name], pathLanguage(path));
  return { name, location: `${page}?utm_source=${name}&utm_medium=print` };
};
