import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
// The same small box as the cookie question.
import styles from "../AdConsent/AdConsent.module.scss";

import { needsChoice } from "../AdConsent";
import { DefaultButton } from "../Buttons";
import { trackJoinDiscord } from "../../lib/analytics";
import { readChoice } from "../../lib/consent";
import { offerFits, rememberOffer } from "../../lib/offer";
import { discordUrl } from "../../lib/site";
import { useText } from "../../lib/useText";

/** Invites a reader to our Discord, once, near the end of a page. */
const Offer = () => {
  const { t } = useText();
  const { asPath } = useRouter();
  const path = asPath.split(/[?#]/)[0];
  const [shown, setShown] = useState(false);

  useEffect(() => {
    setShown(false);
    const start = Date.now();
    const check = () => {
      // The cookie question uses the same corner and comes first.
      if (needsChoice && readChoice() === null) return;
      const fits = offerFits({
        path,
        seconds: (Date.now() - start) / 1000,
        read:
          (window.scrollY + window.innerHeight) /
          document.documentElement.scrollHeight,
      });
      if (!fits) return;
      rememberOffer();
      setShown(true);
    };
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [path]);

  useEffect(() => {
    if (!shown) return;
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShown(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [shown]);

  if (!shown) return null;
  return (
    <div className={styles.box} role="region" aria-label={t("Offer")}>
      <p>
        <strong>{t("Curious when minting opens?")}</strong>{" "}
        {t(
          "Ask us on Discord which stage we are at, and talk to the team and other members."
        )}
      </p>
      <div className={styles.buttons}>
        <DefaultButton
          text={t("Join our Discord")}
          link={discordUrl}
          onClick={() => {
            trackJoinDiscord();
            setShown(false);
          }}
        />
        <button type="button" onClick={() => setShown(false)}>
          {t("No thanks")}
        </button>
      </div>
    </div>
  );
};

export default Offer;
