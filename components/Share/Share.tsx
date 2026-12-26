import React, { useState } from "react";
import { useRouter } from "next/router";
import styles from "./Share.module.scss";

import { absoluteUrl } from "../../lib/site";
import { shareOnXUrl } from "../../lib/share";
import { useText } from "../../lib/useText";

/** Shares this page. The picture comes from the page's link preview. */
const Share = ({ text }: { text: string }) => {
  const { asPath } = useRouter();
  const { t } = useText();
  const [message, setMessage] = useState("");
  const url = absoluteUrl(asPath.split(/[?#]/)[0]);

  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: "ePassport NFT", text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setMessage(t("Link copied"));
    } catch (error) {
      // Closing the share window is not a failure.
      if ((error as Error)?.name !== "AbortError") setMessage(url);
    }
  };

  return (
    <div className={styles.share}>
      <button type="button" onClick={share}>
        {t("Share")}
      </button>
      <a
        href={shareOnXUrl(text, url)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {t("Share on X")}
      </a>
      <span role="status">{message}</span>
    </div>
  );
};

export default Share;
