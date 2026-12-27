import React from "react";
import Link from "next/link";
import styles from "./Footer.module.scss";

import { Logo } from "../Logo";
import { Banner } from "../Banner";
import { CompanyDetails } from "../CompanyDetails";
import { Newsletter } from "../Newsletter";
import { PageLinks } from "../PageLinks";
import { Share } from "../Share";
import { SocialLinks } from "../SocialLinks";
import { founderUrl } from "../../lib/site";
import { useText } from "../../lib/useText";

const sections = [
  { name: "Home", id: "navigation" },
  { name: "About", id: "about" },
  { name: "Roadmap", id: "roadmap" },
  { name: "Showcase", id: "showcase" },
  { name: "Team", id: "team" },
  { name: "Faq", id: "faq" },
] as const;

const Footer = () => {
  const { t } = useText();
  return (
    <footer className={styles.section}>
      <Banner />
      <div className={styles.container}>
        <div className={styles.left}>
          <Logo />
          <div className={styles.iconList}>
            <SocialLinks />
          </div>
          <Share
            text={t(
              "ePassport: your digital passport to the world of unique, mintable NFTs."
            )}
          />
        </div>
        <nav className={styles.menuItems} aria-label={t("Sections")}>
          {sections.map(({ name, id }) => (
            <a key={id} className={styles.item} href={`#${id}`}>
              {t(name)}
            </a>
          ))}
        </nav>
      </div>
      <Newsletter />
      <div className={styles.bottom}>
        {/* The page is built once, so its year can differ from the visitor's. */}
        <span className={styles.copyright} suppressHydrationWarning>
          &copy; {new Date().getFullYear()}{" "}
          {t(
            "ePassport. All rights reserved. This project or any portion thereof may not be reproduced or used in any manner whatsoever without the express written and agreement permission of the owner."
          )}
        </span>
        <span className={styles.author}>
          <Link
            href={founderUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            &copy; ongundemirag
          </Link>
        </span>
      </div>
      <CompanyDetails />
      <PageLinks />
    </footer>
  );
};

export default Footer;
