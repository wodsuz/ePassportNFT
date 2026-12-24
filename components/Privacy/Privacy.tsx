import React from "react";
import styles from "./Privacy.module.scss";

import { Logo } from "../Logo";

const Privacy = () => {
  return (
    <section className={styles.section}>
      <Logo />
      <h1 className={styles.title}>Privacy</h1>
      <div className={styles.container}>
        <p>
          This site uses a visit counter to count page visits. The counter is
          loaded from ai-project-manager.ongun-demirag.workers.dev and sets no
          cookies.
        </p>
        <p>
          If you switch between the light and dark theme, your choice is saved
          in your own browser so the site can remember it.
        </p>
      </div>
    </section>
  );
};

export default Privacy;
