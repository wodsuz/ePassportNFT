import { pathLanguage } from "./language.ts";

/** Address the email marketing account gives for its sign-up form. */
export const newsletterFormUrl = process.env.NEXT_PUBLIC_NEWSLETTER_FORM_URL;

/** Page of the email marketing account where people can unsubscribe. */
export const newsletterUnsubscribeUrl =
  process.env.NEXT_PUBLIC_NEWSLETTER_UNSUBSCRIBE_URL;

/** Name the account expects for the email field, for example "EMAIL". */
export const newsletterEmailField =
  process.env.NEXT_PUBLIC_NEWSLETTER_EMAIL_FIELD || "email";

/** No sign-up without a secure form and a way to unsubscribe. */
export const newsletterEnabled =
  !!newsletterFormUrl?.startsWith("https://") &&
  !!newsletterUnsubscribeUrl?.startsWith("https://");

/**
 * What the account keeps with the email address, so that it is always clear what
 * someone agreed to, and where. The account adds the time itself.
 */
export const consentRecord = (parts: string[], address: string) => {
  const path = address.split(/[?#]/)[0];
  return {
    consent_text: `${parts.join(" ")}.`,
    consent_page: path,
    language: pathLanguage(path),
  };
};
