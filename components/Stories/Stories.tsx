import React from "react";
import styles from "./Stories.module.scss";

import { stories } from "../../lib/stories";
import { useText } from "../../lib/useText";

const Stories = () => {
  const { t } = useText();
  if (stories.length === 0) return null;
  return (
    <section className={styles.section} id="stories">
      <h2 className={styles.title}>{t("What people say about ePassport")}</h2>
      <div className={styles.list}>
        {stories.map(({ quote, language, name, source }) => (
          <figure key={source} className={styles.story}>
            <blockquote cite={source} lang={language}>
              {quote}
            </blockquote>
            <figcaption>
              {name},{" "}
              <a href={source} target="_blank" rel="noopener noreferrer">
                {t("see the original")}
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Stories;
