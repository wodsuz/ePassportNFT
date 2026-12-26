import React, { useEffect, useState } from "react";
import styles from "./CoverVideo.module.scss";
import Image from "next/image";

import { prefersReducedMotion } from "../../lib/motion";
import { useText } from "../../lib/useText";

const POSTER = "/assets/hpPoster.svg";
const ANIMATION = "/assets/hpGif.gif";

const CoverVideo = () => {
  const { t } = useText();
  const [src, setSrc] = useState(POSTER);

  // The animation is over 1 MB, so a light drawing of its first frame is shown
  // until the page has loaded.
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const animation = new window.Image();
    animation.onload = () => setSrc(ANIMATION);
    const load = () => {
      animation.src = ANIMATION;
    };

    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });

    return () => {
      window.removeEventListener("load", load);
      animation.onload = null;
    };
  }, []);

  return (
    <div className={styles.VideoContainer}>
      <Image
        src={src}
        alt={t("Homepage ePassport gif")}
        height={720}
        width={1280}
        priority
      />
    </div>
  );
};

export default CoverVideo;
