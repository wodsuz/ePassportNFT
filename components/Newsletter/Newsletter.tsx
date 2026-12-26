import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "./Newsletter.module.scss";

import { trackSignUp } from "../../lib/analytics";
import { readCampaign, type Campaign } from "../../lib/campaign";
import {
  consentRecord,
  newsletterEmailField,
  newsletterEnabled,
  newsletterFormUrl,
  newsletterUnsubscribeUrl,
} from "../../lib/newsletter";
import { useText } from "../../lib/useText";

const Newsletter = () => {
  const { t, link } = useText();
  const { asPath } = useRouter();
  const [campaign, setCampaign] = useState<Campaign>({});

  if (!newsletterEnabled) return null;
  // The same words as next to the checkbox below.
  const consent = consentRecord(
    [
      t("I agree to receive ePassport news by email. I can"),
      t("unsubscribe"),
      t("at any time. See"),
      t("Privacy"),
    ],
    asPath
  );
  return (
    <form
      className={styles.form}
      action={newsletterFormUrl}
      method="post"
      target="_blank"
      onFocus={() => setCampaign(readCampaign())}
      onSubmit={trackSignUp}
    >
      <p>
        <strong>{t("Not ready to join yet?")}</strong>{" "}
        {t(
          "Leave your email and hear about the next steps on our roadmap, such as the minting stage, without checking back yourself."
        )}
      </p>
      <label htmlFor="newsletter-email">
        {t("Get ePassport news by email")}
      </label>
      <div className={styles.row}>
        <input
          id="newsletter-email"
          type="email"
          name={newsletterEmailField}
          placeholder={t("Email")}
          autoComplete="email"
          required
        />
        <button type="submit">{t("Sign up")}</button>
      </div>
      <label className={styles.consent}>
        <input type="checkbox" name="consent" value="yes" required />
        <span>
          {t("I agree to receive ePassport news by email. I can")}{" "}
          <a
            href={newsletterUnsubscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("unsubscribe")}
          </a>{" "}
          {t("at any time. See")}{" "}
          <Link href={link("/privacy")}>{t("Privacy")}</Link>.
        </span>
      </label>
      {Object.entries({ ...consent, ...campaign }).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
    </form>
  );
};

export default Newsletter;
