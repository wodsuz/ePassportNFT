import React from "react";
import Link from "next/link";

import styles from "./Logo.module.scss";
import { useText } from "../../lib/useText";

const Logo = () => {
  const { link } = useText();
  return (
    <div className={styles.logoText}>
      <Link href={link("/")}>ePassport</Link>
    </div>
  );
};

export default Logo;
