import React from "react";
import Link from "next/link";
import styles from "./CompanyDetails.module.scss";

import {
  companyAddress,
  companyEnabled,
  companyName,
  contactEmail,
} from "../../lib/company";

/** Who runs the site, at the bottom of every page. */
const CompanyDetails = () => {
  if (!companyEnabled) return null;
  return (
    <address className={styles.details}>
      This site is run by {companyName}, {companyAddress}.{" "}
      {contactEmail ? (
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
      ) : (
        <Link href="/contact">Write to us</Link>
      )}
    </address>
  );
};

export default CompanyDetails;
