import React from "react";
import styles from "./Banner.module.scss";

import { useText } from "../../lib/useText";

const DESIGNS = [1, 2, 3, 4, 11, 7];

const Banner = () => {
  const { t } = useText();
  return (
    <section className={styles.Section}>
      <div className={styles.ImgContainer}>
        {DESIGNS.map((design, index) => (
          <img
            key={design}
            src={`/assets/Nfts/Group ${design}.svg`}
            alt={t("Banner ePassport image {number}", { number: index + 1 })}
            width={1045}
            height={1020}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
      <h2 className={styles.Title}>
        {t("Mint Your Virtual")} <br /> ePassport{" "}
      </h2>
      <div className={styles.BtnContainer}>
        <button type="button" className={styles.JoinNow}>
          {t("Join Now")}
        </button>
      </div>
    </section>
  );
};

export default Banner;
