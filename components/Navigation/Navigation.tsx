import React, { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";

import styles from "./Navigation.module.scss";

import { Logo } from "../Logo";
import { DefaultButton, ThemeButton } from "../Buttons";
import { SocialLinks } from "../SocialLinks";
import { trackFirstUse } from "../../lib/analytics";
import { useText } from "../../lib/useText";

const sections = [
  { name: "Home", id: "navigation" },
  { name: "About", id: "about" },
  { name: "Roadmap", id: "roadmap" },
  { name: "Showcase", id: "showcase" },
  { name: "Team", id: "team" },
  { name: "Faq", id: "faq" },
  { name: "Contact", id: "contact" },
  { name: "Whitepaper", id: "contact" },
] as const;

const Navigation = () => {
  const { t } = useText();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className={styles.section} id="navigation">
      <nav
        className={styles.navbar}
        aria-label={t("Main")}
        onKeyDown={(e) => {
          if (e.key !== "Escape" || !open) return;
          setOpen(false);
          menuButton.current?.focus();
        }}
        onBlur={(e) => {
          // The open menu covers the page, so it closes when focus moves on.
          const next = e.relatedTarget;
          if (next && !e.currentTarget.contains(next)) setOpen(false);
        }}
      >
        <Logo />
        <button
          type="button"
          ref={menuButton}
          className={styles.menuButton}
          aria-label={t("Menu")}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <span
            className={open ? styles.hamburgerMenuAfter : styles.hamburgerMenu}
          />
        </button>
        <ul
          id="menu"
          className={open ? `${styles.menu} ${styles.open}` : styles.menu}
        >
          {sections.map(({ name, id }) => (
            <li key={name} className={styles.menuItem}>
              <a href={`#${id}`} onClick={() => setOpen(false)}>
                {t(name)}
              </a>
            </li>
          ))}
          <li>
            <ThemeButton
              resolvedTheme={mounted ? resolvedTheme : undefined}
              setTheme={setTheme}
            />
          </li>
          <li className={styles.iconList}>
            <SocialLinks />
          </li>
          <li className={styles.mobile}>
            <DefaultButton
              text={t("Connect Wallet")}
              link="https://google.com"
              onClick={trackFirstUse}
            />
          </li>
        </ul>

        <div className={styles.desktop}>
          <DefaultButton
            text={t("Connect Wallet")}
            link="https://google.com"
            onClick={trackFirstUse}
          />
        </div>
      </nav>
    </section>
  );
};

export default Navigation;
