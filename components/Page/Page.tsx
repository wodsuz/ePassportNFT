import React from "react";
import styles from "./Page.module.scss";

import { Logo } from "../Logo";
import { PageLinks } from "../PageLinks";

/** Simple page with text, for everything besides the home page. */
const Page = ({ title, children }: { title: string; children: any }) => {
  return (
    <section className={styles.section}>
      <Logo />
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.container}>{children}</div>
      <PageLinks />
    </section>
  );
};

export default Page;
