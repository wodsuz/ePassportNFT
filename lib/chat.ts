import type { Language } from "./language.ts";

declare global {
  interface Window {
    $crisp?: unknown[];
    CRISP_WEBSITE_ID?: string;
    CRISP_RUNTIME_CONFIG?: { locale: string };
  }
}

/** Website ID of the Crisp account. Without it there is no chat. */
export const crispWebsiteId = process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID;

export const chatEnabled = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(
  crispWebsiteId ?? ""
);

/**
 * Loads Crisp and opens the chat. Call it only after the visitor asked for the
 * chat, because Crisp sets a cookie.
 */
export const openChat = (
  language: Language,
  { onReady, onError }: { onReady: () => void; onError: () => void }
) => {
  if (!chatEnabled) return;
  // On the left, because the button back to the top is on the right.
  window.$crisp = [
    ["config", "position:reverse", [true]],
    ["do", "chat:open"],
  ];
  window.CRISP_WEBSITE_ID = crispWebsiteId;
  window.CRISP_RUNTIME_CONFIG = { locale: language };

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://client.crisp.chat/l.js";
  script.onload = onReady;
  script.onerror = onError;
  document.head.appendChild(script);
};
