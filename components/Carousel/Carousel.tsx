import React, { useEffect, useRef, useState } from "react";
import styles from "./Carousel.module.scss";
import Image from "next/image";

import { cardStyle, nextCard, swipeStep } from "../../lib/cards";
import { prefersReducedMotion } from "../../lib/motion";
import { useInView } from "../../lib/useInView";
import { useText } from "../../lib/useText";

const CARD_COUNT = 16;
const AUTOPLAY_DELAY = 1800;

const Carousel = () => {
  const { t } = useText();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const dragStart = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [furthest, setFurthest] = useState(0);

  const show = (index: number) => {
    const card = Math.min(Math.max(index, 0), CARD_COUNT - 1);
    setActive(card);
    setFurthest((current) => Math.max(current, card));
  };

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    const timer = setTimeout(
      () => show(nextCard(active, CARD_COUNT)),
      AUTOPLAY_DELAY
    );
    return () => clearTimeout(timer);
  }, [active, inView]);

  return (
    <div className={styles.Container} ref={ref}>
      <div
        className={styles.Stack}
        onPointerDown={(e) => (dragStart.current = e.clientX)}
        onPointerCancel={() => (dragStart.current = null)}
        onPointerLeave={() => (dragStart.current = null)}
        onPointerUp={(e) => {
          if (dragStart.current === null) return;
          const step = swipeStep(e.clientX - dragStart.current);
          dragStart.current = null;
          if (step !== 0) show(active + step);
        }}
      >
        <div className={styles.Cards}>
          {Array.from({ length: CARD_COUNT }, (_, index) => (
            <div
              key={index}
              className={
                index === active
                  ? styles.Card
                  : `${styles.Card} ${styles.Behind}`
              }
              style={cardStyle(index, active, CARD_COUNT)}
              aria-hidden={index !== active}
            >
              {/* A picture is only loaded shortly before its card is shown. */}
              {index <= furthest + 1 && (
                <Image
                  className={styles.Images}
                  width={1045}
                  height={1020}
                  src={`/assets/Nfts/Group ${index + 1}.svg`}
                  alt={t("ePassport design {number} of {count}", {
                    number: index + 1,
                    count: CARD_COUNT,
                  })}
                  draggable={false}
                />
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          className={styles.Previous}
          aria-label={t("Previous ePassport")}
          disabled={active === 0}
          onClick={() => show(active - 1)}
        />
        <button
          type="button"
          className={styles.Next}
          aria-label={t("Next ePassport")}
          disabled={active === CARD_COUNT - 1}
          onClick={() => show(active + 1)}
        />
        <div className={styles.Count}>
          {active + 1} / {CARD_COUNT}
        </div>
      </div>
    </div>
  );
};

export default Carousel;
