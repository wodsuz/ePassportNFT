declare global {
  interface Window {
    plausible?: (event: string) => void;
  }
}

/** Site name registered in Plausible. Without it Plausible is not loaded. */
export const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

/** Records the main conversion: a visitor follows a Discord invite. */
export const trackJoinDiscord = () => {
  window.plausible?.("Join Discord");
};
