import { readStorage, writeStorage } from "./storage.ts";

const CHOICE_KEY = "tracking-choice";
const CAMPAIGN_KEY = "first-campaign";
const FIRST_USE_KEY = "first-use";

type TrackingKey = typeof CAMPAIGN_KEY | typeof FIRST_USE_KEY;

export type Choice = "allowed" | "declined";

// Kept in memory only, so nothing is saved before the visitor allowed it.
const visit = new Map<TrackingKey, string>();

export const readChoice = (): Choice | null => {
  const choice = readStorage(CHOICE_KEY);
  return choice === "allowed" || choice === "declined" ? choice : null;
};

/** Forgets what was kept for tracking, also what an older version saved. */
export const forgetTracking = () => {
  visit.clear();
  writeStorage(CAMPAIGN_KEY, null);
  writeStorage(FIRST_USE_KEY, null);
};

/** Remembers the answer. Without one, the visitor is asked again. */
export const saveChoice = (choice: Choice | null) => {
  writeStorage(CHOICE_KEY, choice);
  if (choice === "allowed") {
    visit.forEach((value, key) => writeStorage(key, value));
  } else {
    forgetTracking();
  }
};

export const readTracking = (key: TrackingKey): string | null =>
  visit.get(key) ??
  (readChoice() === "allowed" ? readStorage(key) : null);

export const writeTracking = (key: TrackingKey, value: string) => {
  visit.set(key, value);
  if (readChoice() === "allowed") writeStorage(key, value);
};
