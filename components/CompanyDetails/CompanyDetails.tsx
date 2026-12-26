import React from "react";
import Link from "next/link";
import styles from "./CompanyDetails.module.scss";

import {
  companyAddress,
  companyEnabled,
  companyName,
  contactEmail,
} from "../../lib/company";
import { useText } from "../../lib/useText";

/** Who runs the site, at the bottom of every page. */
const CompanyDetails = () => {
  const { t, link } = useText();
  if (!companyEnabled) return null;
  return (
    <address className={styles.details}>
      {t("This site is run by {name}, {address}.", {
        name: companyName!,
        address: companyAddress!,
      })}{" "}
      {contactEmail ? (
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
      ) : (
        <Link href={link("/contact")}>{t("Write to us")}</Link>
      )}
    </address>
  );
};

export default CompanyDetails;
