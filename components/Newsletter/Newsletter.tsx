import React, { useState } from "react";
import Link from "next/link";
import styles from "./Newsletter.module.scss";

import { trackSignUp } from "../../lib/analytics";
import { readCampaign, type Campaign } from "../../lib/campaign";
import {
  newsletterEmailField,
  newsletterEnabled,
  newsletterFormUrl,
  newsletterUnsubscribeUrl,
} from "../../lib/newsletter";

const Newsletter = () => {
  const [campaign, setCampaign] = useState<Campaign>({});

  if (!newsletterEnabled) return null;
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
        <strong>Not ready to join yet?</strong> Leave your email and hear about
        the next steps on our roadmap, such as the minting stage, without
        checking back yourself.
      </p>
      <label htmlFor="newsletter-email">Get ePassport news by email</label>
      <div className={styles.row}>
        <input
          id="newsletter-email"
          type="email"
          name={newsletterEmailField}
          placeholder="Email"
          autoComplete="email"
          required
        />
        <button type="submit">Sign up</button>
      </div>
      <label className={styles.consent}>
        <input type="checkbox" name="consent" value="yes" required />
        <span>
          I agree to receive ePassport news by email. I can{" "}
          <a
            href={newsletterUnsubscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            unsubscribe
          </a>{" "}
          at any time. See <Link href="/privacy">Privacy</Link>.
        </span>
      </label>
      {Object.entries(campaign).map(([tag, value]) => (
        <input key={tag} type="hidden" name={tag} value={value} />
      ))}
    </form>
  );
};

export default Newsletter;
