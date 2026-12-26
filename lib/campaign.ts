import { readChoice, readTracking, writeTracking } from "./consent.ts";

const STORAGE_KEY = "first-campaign";
const MAX_LENGTH = 100;
const TAGS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];

export type Campaign = Record<string, string>;

/** Campaign tags of the first tagged visit, or nothing. */
export const readCampaign = (): Campaign => {
  try {
    const saved = JSON.parse(readTracking(STORAGE_KEY) ?? "{}");
    return Object.fromEntries(
      TAGS.filter((tag) => typeof saved?.[tag] === "string").map((tag) => [
        tag,
        saved[tag],
      ])
    );
  } catch {
    return {};
  }
};

/** Keeps the campaign tags of an address, unless earlier ones are saved. */
export const saveCampaign = (search: string) => {
  if (readChoice() === "declined") return;
  if (Object.keys(readCampaign()).length > 0) return;

  const params = new URLSearchParams(search);
  const campaign: Campaign = {};
  for (const tag of TAGS) {
    const value = params.get(tag)?.trim();
    if (value) campaign[tag] = value.slice(0, MAX_LENGTH);
  }
  if (Object.keys(campaign).length > 0) {
    writeTracking(STORAGE_KEY, JSON.stringify(campaign));
  }
};
