import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./AdConsent.module.scss";

import { googleAdsId, loadGoogleAds } from "../../lib/ads";
import { plausibleDomain } from "../../lib/analytics";
import { readChoice, saveChoice, type Choice } from "../../lib/consent";
import { newsletterEnabled } from "../../lib/newsletter";

/** Without one of these nothing is tracked that needs consent. */
export const needsChoice = !!googleAdsId || !!plausibleDomain || newsletterEnabled;

const AdConsent = () => {
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    if (!needsChoice) return;
    const choice = readChoice();
    if (choice === "allowed") loadGoogleAds();
    setAsking(choice === null);
  }, []);

  const choose = (choice: Choice) => {
    saveChoice(choice);
    if (choice === "allowed") loadGoogleAds();
    setAsking(false);
  };

  if (!asking) return null;
  return (
    <div className={styles.box} role="region" aria-label="Cookie choice">
      <p>
        {googleAdsId
          ? "May we use Google Ads cookies and remember which link brought you here, to see which of our ads work?"
          : "May we remember in your browser which link brought you here, to see which of our posts work?"}{" "}
        <Link href="/privacy">Privacy</Link>
      </p>
      <div className={styles.buttons}>
        <button type="button" onClick={() => choose("declined")}>
          Decline
        </button>
        <button type="button" onClick={() => choose("allowed")}>
          Allow
        </button>
      </div>
    </div>
  );
};

export default AdConsent;
