import React, { useRef, useEffect } from "react";
import useWindowScroll from "react-use/lib/useWindowScroll";

import styles from "./ScrollToTop.module.scss";
import { useText } from "../../lib/useText";

const ScrollToTop = () => {
  const { t } = useText();
  const ref = useRef<HTMLAnchorElement>(null);
  const { y } = useWindowScroll();

  useEffect(() => {
    if (y > 200) {
      ref.current!.style.display = "flex";
    } else {
      ref.current!.style.display = "none";
    }
  }, [y]);

  return (
    <a
      className={styles.Up}
      ref={ref}
      href="#navigation"
      aria-label={t("Back to top")}
    >
      &#x2191;
    </a>
  );
};

export default ScrollToTop;
