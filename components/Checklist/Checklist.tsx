import React from "react";
import styles from "./Checklist.module.scss";

import { checklistPath, checklists, costLogPath } from "../../lib/checklist";
import { useText } from "../../lib/useText";

/** A list to tick off on the screen or on paper. Nothing is sent or saved. */
const Checklist = () => {
  const { language, t } = useText();
  return (
    <>
      <div className={styles.downloads}>
        <button type="button" onClick={() => window.print()}>
          {t("Print or save as PDF")}
        </button>
        <a href={checklistPath(language)} download>
          {t("Download the checklist (TXT)")}
        </a>
        <a href={costLogPath(language)} download>
          {t("Download the cost log (CSV)")}
        </a>
      </div>
      {checklists[language].groups.map(({ heading, items }) => (
        <fieldset key={heading} className={styles.group}>
          <legend>{heading}</legend>
          {items.map((item) => (
            <label key={item}>
              <input type="checkbox" autoComplete="off" />
              <span>{item}</span>
            </label>
          ))}
        </fieldset>
      ))}
    </>
  );
};

export default Checklist;
