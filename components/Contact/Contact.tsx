import React from "react";
import Link from "next/link";
import styles from "./Contact.module.scss";

import { trackJoinDiscord } from "../../lib/analytics";
import { contactEmail } from "../../lib/company";
import { discordUrl, twitterUrl } from "../../lib/site";

const Contact = () => {
  return (
    <section className={styles.Section} id="contact">
      <h2 className={styles.Title}>Contact Us</h2>
      <p className={styles.SubTitle}>We'd love to hear from you.</p>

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
              aria-label="Email"
              placeholder="Email"
              autoComplete="email"
              required
            />
          </div>
          <div className={styles.MainDiv}>
            <textarea
              name="Message"
              aria-label="Your Message"
              placeholder="Your Message"
              required
              rows={5}
              maxLength={200}
            ></textarea>
          </div>
          <div className={styles.MainDiv}>
            <button type="submit" className={styles.SubmitButton}>
              Send
            </button>
          </div>
        </form>
      ) : (
        <p className={styles.Text}>
          Write to us on{" "}
          <Link
            href={discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackJoinDiscord}
          >
            Discord
          </Link>{" "}
          or{" "}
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
