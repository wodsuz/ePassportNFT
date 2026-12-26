import { reportAdConversion } from "./ads.ts";
import { readCampaign } from "./campaign.ts";
import { readTracking, writeTracking } from "./consent.ts";
import {
  joinExperiment,
  readVariant,
  variants,
  winner,
  type Variant,
} from "./experiment.ts";

declare global {
  interface Window {
    plausible?: (
      event: string,
      options?: { props: Record<string, string> }
    ) => void;
  }
}

const FIRST_USE_KEY = "first-use";

/** Site name registered in Plausible. Without it Plausible is not loaded. */
export const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

const trackEvent = (event: string) => {
  const variant = readVariant();
  const props = variant
    ? { ...readCampaign(), home_buttons: variant }
    : readCampaign();
  window.plausible?.(event, { props });
};

/**
 * The version of the home page buttons to show. The first time it is recorded,
 * so that the Discord joins of both versions can be compared. Without Plausible
 * nothing can be compared, so there is no test.
 */
export const chooseHomeButtons = (): Variant => {
  if (winner) return winner;
  if (!plausibleDomain) return variants[0];

  const known = readVariant();
  if (known) return known;
  const variant = joinExperiment();
  if (variant) trackEvent("Home Buttons Shown");
  return variant ?? variants[0];
};

/** Records the main conversion: a visitor follows a Discord invite. */
export const trackJoinDiscord = () => {
  trackEvent("Join Discord");
  reportAdConversion();
};

/** A visitor sends the newsletter form. */
export const trackSignUp = () => trackEvent("Sign Up");

/** A visitor presses one of the main buttons for the first time. */
export const trackFirstUse = () => {
  if (readTracking(FIRST_USE_KEY)) return;
  writeTracking(FIRST_USE_KEY, "yes");
  trackEvent("First Use");
};

/** A visitor leaves for the marketplace. The purchase itself happens there. */
export const trackVisitOpensea = () => trackEvent("Visit OpenSea");
