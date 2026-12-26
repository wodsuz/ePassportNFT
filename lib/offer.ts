import { englishPath } from "./language.ts";
import { readStorage, writeStorage } from "./storage.ts";

const STORAGE_KEY = "offer-seen";
const LEAST_SECONDS = 20;
const LEAST_READ = 0.6;

// Also kept in memory, for browsers that block storage.
let seenNow = false;

export const offerSeen = () => seenNow || readStorage(STORAGE_KEY) === "yes";

/** Called when the offer appears, so that it never appears twice. */
export const rememberOffer = () => {
  seenNow = true;
  writeStorage(STORAGE_KEY, "yes");
};

/** Only pages people read or use, not the contact page or the terms. */
const hasOffer = (path: string) =>
  /^\/((resources|how-to)\/.+|nft-cost-calculator)$/.test(englishPath(path));

/** Whether a visitor has seen enough of a page for the offer to be welcome. */
export const offerFits = ({
  path,
  seconds,
  read,
}: {
  path: string;
  seconds: number;
  /** Part of the page that was on the screen, from 0 to 1. */
  read: number;
}) =>
  hasOffer(path) &&
  seconds >= LEAST_SECONDS &&
  read >= LEAST_READ &&
  !offerSeen();
