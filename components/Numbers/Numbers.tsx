import React, { useEffect, useState } from "react";
import styles from "./Numbers.module.scss";

import { numbersPath, readMembers } from "../../lib/numbers";
import { useText } from "../../lib/useText";

/**
 * Numbers that anyone can check. The members come live from Discord and stay
 * hidden when Discord gives no answer.
 */
const Numbers = ({ guides, words }: { guides: number; words: number }) => {
  const { language, t } = useText();
  const [members, setMembers] = useState<number | null>(null);

  useEffect(() => {
    let left = false;
    fetch(numbersPath)
      .then((response) => (response.ok ? response.json() : null))
      .then((answer) => {
        if (!left) setMembers(readMembers(answer));
      })
      .catch(() => {});
    return () => {
      left = true;
    };
  }, []);

  const numbers = [
    { value: members, label: t("members on our Discord") },
    { value: guides, label: t("free guides and how-to pages") },
    { value: words, label: t("NFT words explained in the glossary") },
  ];
  return (
    <section className={styles.section} id="numbers">
      <h2 className={styles.title}>{t("ePassport in numbers")}</h2>
      <ul className={styles.list}>
        {numbers.map(
          ({ value, label }) =>
            value !== null && (
              <li key={label}>
                <strong>{value.toLocaleString(language)}</strong> {label}
              </li>
            )
        )}
      </ul>
    </section>
  );
};

export default Numbers;
