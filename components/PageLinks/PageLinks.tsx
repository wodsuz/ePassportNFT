import React from "react";
import Link from "next/link";
import styles from "./PageLinks.module.scss";

const PageLinks = () => {
  return (
    <nav className={styles.links} aria-label="More pages">
      <Link href="/contact">Contact</Link>
      <Link href="/help">Help</Link>
      <Link href="/resources">Resources</Link>
      <Link href="/terms">Terms</Link>
      <Link href="/privacy">Privacy</Link>
    </nav>
  );
};

export default PageLinks;
