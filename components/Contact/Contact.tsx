import React from "react";
import Link from "next/link";
import styles from "./Contact.module.scss";

import { trackJoinDiscord } from "../../lib/analytics";
import { contactEmail } from "../../lib/company";
import { discordUrl, twitterUrl } from "../../lib/site";
import { useText } from "../../lib/useText";

const Contact = () => {
  const { t } = useText();
  return (
    <section className={styles.Section} id="contact">
      <h2 className={styles.Title}>{t("Contact Us")}</h2>
      <p className={styles.SubTitle}>{t("We'd love to hear from you.")}</p>

      {contactEmail ? (
        // Opens the message in the visitor's own email program.
        <form
          className={styles.Form}
          action={`mailto:${contactEmail}?subject=ePassport`}
          method="post"
          encType="text/plain"
        >
          <div className={styles.MainDiv}>
            <input
              type="email"
              name="Email"
              aria-label={t("Email")}
              placeholder={t("Email")}
              autoComplete="email"
              required
            />
          </div>
          <div className={styles.MainDiv}>
            <textarea
              name="Message"
              aria-label={t("Your Message")}
              placeholder={t("Your Message")}
              required
              rows={5}
              maxLength={200}
            ></textarea>
          </div>
          <div className={styles.MainDiv}>
            <button type="submit" className={styles.SubmitButton}>
              {t("Send")}
            </button>
          </div>
        </form>
      ) : (
        <p className={styles.Text}>
          {t("Write to us on")}{" "}
          <Link
            href={discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackJoinDiscord}
          >
            Discord
          </Link>{" "}
          {t("or")}{" "}
          <Link href={twitterUrl} target="_blank" rel="noopener noreferrer">
            X
          </Link>
          .
        </p>
      )}
    </section>
  );
};

export default Contact;
