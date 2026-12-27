import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "./PageLinks.module.scss";

import {
  englishPath,
  languageNames,
  languages,
  localPath,
} from "../../lib/language";
import { completeGuidePath } from "../../lib/site";
import { useText } from "../../lib/useText";

const pages = [
  { name: "Contact", path: "/contact" },
  { name: "Help", path: "/help" },
  { name: "Prices", path: "/pricing" },
  { name: "Complete guide", path: completeGuidePath },
  { name: "Resources", path: "/resources" },
  { name: "How to", path: "/how-to" },
  { name: "Glossary", path: "/glossary" },
  { name: "NFT cost calculator", path: "/nft-cost-calculator" },
  { name: "NFT checklist", path: "/nft-checklist" },
  { name: "Press kit", path: "/press" },
  { name: "Terms", path: "/terms" },
  { name: "Privacy", path: "/privacy" },
] as const;

const PageLinks = () => {
  const { language, t, link } = useText();
  const { pathname, asPath } = useRouter();
  // An error page exists once, so from there the home page is the other choice.
  const page = /^\/(404|_error)$/.test(pathname)
    ? "/"
    : englishPath(asPath.split(/[?#]/)[0]);

  return (
    <nav className={styles.links} aria-label={t("More pages")}>
      {pages.map(({ name, path }) => (
        <Link key={path} href={link(path)}>
          {t(name)}
        </Link>
      ))}
      {languages
        .filter((other) => other !== language)
        .map((other) => (
          // A normal link, so that the browser also learns the new language.
          <a
            key={other}
            href={localPath(page, other)}
            hrefLang={other}
            lang={other}
          >
            {languageNames[other]}
          </a>
        ))}
    </nav>
  );
};

export default PageLinks;
