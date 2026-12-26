import { reportAdConversion } from "./ads.ts";
import { readCampaign } from "./campaign.ts";
import { readTracking, writeTracking } from "./consent.ts";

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
  window.plausible?.(event, { props: readCampaign() });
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
