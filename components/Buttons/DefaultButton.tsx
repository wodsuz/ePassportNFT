import React from "react";
import Link from "next/link";

import styles from "./DefaultButton.module.scss";

const DefaultButton = ({
  text,
  link,
  onClick,
}: {
  text: string;
  link: string;
  onClick?: () => void;
}) => {
  if (link.startsWith("#")) {
    return (
      <a href={link} className={styles.button} onClick={onClick}>
        {text}
      </a>
    );
  }
  return (
    <Link
      href={link}
      className={styles.button}
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
    >
      {text}
    </Link>
  );
};

export default DefaultButton;
