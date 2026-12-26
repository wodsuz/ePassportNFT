import React from "react";
import styles from "./Page.module.scss";

import { Breadcrumbs } from "../Breadcrumbs";
import { CompanyDetails } from "../CompanyDetails";
import { Logo } from "../Logo";
import { PageLinks } from "../PageLinks";
import { SocialLinks } from "../SocialLinks";
import type { Crumb } from "../../lib/structuredData";
import { useText } from "../../lib/useText";

/** Simple page with text, for everything besides the home page. */
const Page = ({
  title,
  path,
  parents = [],
  answer,
  children,
}: {
  title: string;
  /** Short, exact answer at the top, which others can quote. */
  answer?: string;
  /**
   * Address of the English version. Left out for error pages, which have no
   * address of their own.
   */
  path?: string;
  /** The pages between the home page and this one. */
  parents?: Crumb[];
  children: any;
}) => {
  const { t, link } = useText();
  const trail = [
    { name: t("Home"), path: "/" },
    ...parents,
    { name: title, path: path ?? "" },
  ].map((crumb) => ({ ...crumb, path: link(crumb.path) }));
  return (
    <section className={styles.section}>
      <Logo />
      {path && <Breadcrumbs trail={trail} />}
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.container}>
        {answer && <p className={styles.answer}>{answer}</p>}
        {children}
      </div>
      <div className={styles.social}>
        <SocialLinks />
      </div>
      <CompanyDetails />
      <PageLinks />
    </section>
  );
};

export default Page;
