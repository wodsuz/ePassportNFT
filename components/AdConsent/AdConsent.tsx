import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./AdConsent.module.scss";

import { googleAdsId, loadGoogleAds } from "../../lib/ads";
import { plausibleDomain } from "../../lib/analytics";
import { readChoice, saveChoice, type Choice } from "../../lib/consent";
import { newsletterEnabled } from "../../lib/newsletter";
import { useText } from "../../lib/useText";

/** Without one of these nothing is tracked that needs consent. */
export const needsChoice = !!googleAdsId || !!plausibleDomain || newsletterEnabled;

const AdConsent = () => {
  const { t, link } = useText();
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
    <div className={styles.box} role="region" aria-label={t("Cookie choice")}>
      <p>
        {googleAdsId
          ? t(
              "May we use Google Ads cookies and remember which link brought you here and which version of the home page you saw, to see which of our ads and pages work?"
            )
          : t(
              "May we remember in your browser which link brought you here and which version of the home page you saw, to see which of our posts and pages work?"
            )}{" "}
        <Link href={link("/privacy")}>{t("Privacy")}</Link>
      </p>
      <div className={styles.buttons}>
        <button type="button" onClick={() => choose("declined")}>
          {t("Decline")}
        </button>
        <button type="button" onClick={() => choose("allowed")}>
          {t("Allow")}
        </button>
      </div>
    </div>
  );
};

export default AdConsent;
