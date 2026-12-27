import React, { useState } from "react";
import Link from "next/link";
import styles from "./Chat.module.scss";

import { chatEnabled, openChat } from "../../lib/chat";
import { useText } from "../../lib/useText";

/** Opens the live chat. Nothing of the chat tool is loaded before the click. */
const Chat = () => {
  const { language, t, link } = useText();
  const [state, setState] = useState<"closed" | "loading" | "open" | "failed">(
    "closed"
  );

  // Once it is open, the chat tool shows its own button.
  if (!chatEnabled || state === "open") return null;
  if (state === "failed") {
    return (
      <p className={styles.chat} role="status" data-screen-only>
        {t("The chat did not open.")}{" "}
        <Link href={link("/contact")}>{t("Other ways to reach us")}</Link>
      </p>
    );
  }
  return (
    <button
      type="button"
      className={styles.chat}
      disabled={state === "loading"}
      data-screen-only
      onClick={() => {
        setState("loading");
        openChat(language, {
          onReady: () => setState("open"),
          onError: () => setState("failed"),
        });
      }}
    >
      {state === "loading" ? t("Opening the chat…") : t("Chat with us")}
    </button>
  );
};

export default Chat;
