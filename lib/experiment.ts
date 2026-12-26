import { readChoice, readTracking, writeTracking } from "./consent.ts";

const STORAGE_KEY = "home-buttons";

/**
 * The two versions of the first screen of the home page: only the "Explore"
 * button, or a button to our Discord next to it.
 */
export const variants = ["explore", "explore-and-join"] as const;
export type Variant = (typeof variants)[number];

/** To stop the test and keep the winner, put its name here. */
export const winner: Variant | null = null;

/** The version this visitor takes part with, or nothing. */
export const readVariant = (): Variant | null =>
  variants.find((variant) => variant === readTracking(STORAGE_KEY)) ?? null;

/**
 * Gives a new visitor one of the versions by chance. Visitors who do not want
 * to be measured do not take part.
 */
export const joinExperiment = (random = Math.random()): Variant | null => {
  if (readChoice() === "declined") return null;
  const variant = variants[Math.floor(random * variants.length)];
  writeTracking(STORAGE_KEY, variant);
  return variant;
};
