import React from "react";
import Link from "next/link";
import styles from "./Breadcrumbs.module.scss";

import { StructuredData } from "../StructuredData";
import { breadcrumbData, type Crumb } from "../../lib/structuredData";
import { useText } from "../../lib/useText";

/** The way from the home page to this page. The last step is the page itself. */
const Breadcrumbs = ({ trail }: { trail: Crumb[] }) => {
  const { t } = useText();
  return (
    <nav aria-label={t("Breadcrumbs")}>
      <StructuredData name="breadcrumbs" data={breadcrumbData(trail)} />
      <ol className={styles.trail}>
        {trail.map(({ name, path }, index) => (
          <li key={path}>
            {index < trail.length - 1 ? (
              <Link href={path}>{name}</Link>
            ) : (
              <span aria-current="page">{name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
