import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./AdConsent.module.scss";

import {
  googleAdsId,
  loadGoogleAds,
  readAdChoice,
  saveAdChoice,
  type AdChoice,
} from "../../lib/ads";

const AdConsent = () => {
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    if (!googleAdsId) return;
    const choice = readAdChoice();
    if (choice === "allowed") loadGoogleAds();
    setAsking(choice === null);
  }, []);

  const choose = (choice: AdChoice) => {
    saveAdChoice(choice);
    if (choice === "allowed") loadGoogleAds();
    setAsking(false);
  };

  if (!asking) return null;
  return (
    <div className={styles.box} role="region" aria-label="Ad cookies">
      <p>
        May we use Google Ads cookies to see which of our ads work?{" "}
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
