import { readStorage, writeStorage } from "./storage.ts";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const CONSENT_KEY = "ad-cookies";

/** Google Ads account ("AW-..."). Without it nothing of Google is loaded. */
export const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;

/** Label of the conversion action that counts Discord joins. */
export const googleAdsLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL;

export type AdChoice = "allowed" | "declined";

export const readAdChoice = (): AdChoice | null => {
  const choice = readStorage(CONSENT_KEY);
  return choice === "allowed" || choice === "declined" ? choice : null;
};

export const saveAdChoice = (choice: AdChoice | null) =>
  writeStorage(CONSENT_KEY, choice);

/** Loads the Google Ads tag. Call it only after the visitor allowed it. */
export const loadGoogleAds = () => {
  if (!googleAdsId || window.gtag) return;

  window.dataLayer = window.dataLayer ?? [];
  // Google's tag only understands the "arguments" object, not an array.
  window.gtag = function () {
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", googleAdsId);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
    googleAdsId
  )}`;
  document.head.appendChild(script);
};

/** Reports the main conversion to Google Ads, when its tag is loaded. */
export const reportAdConversion = () => {
  if (!googleAdsId || !googleAdsLabel) return;
  window.gtag?.("event", "conversion", {
    send_to: `${googleAdsId}/${googleAdsLabel}`,
  });
};
