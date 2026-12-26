import React from "react";
import styles from "./ProductVideo.module.scss";

import { languageNames, languages } from "../../lib/language";
import { productVideo } from "../../lib/video";
import { useText } from "../../lib/useText";

const ProductVideo = () => {
  const { language, t } = useText();
  if (!productVideo) return null;
  const { src, poster, captions } = productVideo;
  return (
    <section className={styles.section} id="video">
      <h2 className={styles.title}>{t("See ePassport in under a minute")}</h2>
      <video
        className={styles.video}
        controls
        playsInline
        preload="none"
        poster={poster}
        width={1280}
        height={720}
      >
        <source src={src} type="video/mp4" />
        {languages.map((name) => (
          <track
            key={name}
            kind="captions"
            src={captions[name]}
            srcLang={name}
            label={languageNames[name]}
            default={name === language}
          />
        ))}
      </video>
    </section>
  );
};

export default ProductVideo;
