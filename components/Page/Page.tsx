import React from "react";
import styles from "./Page.module.scss";

import { Breadcrumbs } from "../Breadcrumbs";
import { CompanyDetails } from "../CompanyDetails";
import { Logo } from "../Logo";
import { PageLinks } from "../PageLinks";
import { SocialLinks } from "../SocialLinks";
import type { Crumb } from "../../lib/structuredData";

const home: Crumb = { name: "Home", path: "/" };

/** Simple page with text, for everything besides the home page. */
const Page = ({
  title,
  path,
  parents = [],
  children,
}: {
  title: string;
  /** Left out for error pages, which have no address of their own. */
  path?: string;
  /** The pages between the home page and this one. */
  parents?: Crumb[];
  children: any;
}) => {
  return (
    <section className={styles.section}>
      <Logo />
      {path && <Breadcrumbs trail={[home, ...parents, { name: title, path }]} />}
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.container}>{children}</div>
      <div className={styles.social}>
        <SocialLinks />
      </div>
      <CompanyDetails />
      <PageLinks />
    </section>
  );
};

export default Page;
