import React, { useRef, useEffect } from "react";
import styles from "./Roadmap.module.scss";

import { DrawSvg } from "../DrawSvg";
import { loadGsap } from "../../lib/loadGsap";
import { prefersReducedMotion } from "../../lib/motion";
import { useText } from "../../lib/useText";

const stages = [
  {
    title: "The Grand Launch",
    subText:
      "A new era of ePassport collection, sharing and travelling begins.Launching collection, discord and website",
  },
  {
    title: "ePassport Minting Stage",
    subText:
      "User will have chance to mint their first version ePassports. Passport is required in order to collect stamps and travel around the world.",
  },
  {
    title: "Reward and Partnership",
    subText:
      "Holders of ePassport will be eligible to get benefits and rewards. We will also be partnering with other projects to provide more benefits to our users.",
  },
  {
    title: "Stamp Collection and Traveling",
    subText:
      "Users will be able to collect stamps from different countries and share their experiences with others on their ePassport. ",
  },
  {
    title: "New round of ePassport Minting Stage",
    subText:
      "User will have chance to mint or upgrade their ePassports that will provide different properties and rewards.",
  },
] as const;

const RoadMapItem = ({
  title,
  subText,
  addToReft,
}: {
  title: string;
  subText: string;
  addToReft: any;
}) => {
  return (
    <li className={styles.Item} ref={addToReft}>
      <div className={styles.ItemContainer}>
        <p className={styles.Box}>
          <span className={styles.SubTitle}>{title}</span>
          <span className={styles.Text}>{subText}</span>
        </p>
      </div>
    </li>
  );
};

const Roadmap = () => {
  const { t } = useText();
  const revealRefs = useRef(new Array());
  revealRefs.current = [];

  const addToRefts = (el: HTMLLIElement[]) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let left = false;
    loadGsap().then((gsap) => {
      if (left) return;
      let t1 = gsap.timeline();
      revealRefs.current.forEach((el: HTMLLIElement, index) => {
        t1.fromTo(
          el.childNodes[0],
          {
            y: "0",
          },
          {
            y: "-40%",
            scrollTrigger: {
              id: `section-${index + 1}`,
              trigger: el,
              start: "top center+-=200px",
              end: "bottom center",
              scrub: true,
            },
          }
        );
      });
    });

    return () => {
      left = true;
    };
  }, []);

  return (
    <section className={styles.Section} id="roadmap">
      <h2 className={styles.Title}>{t("Roadmap")}</h2>
      <div className={styles.Container}>
        <div className={styles.SvgContainer}>
          <DrawSvg />
        </div>
        <ul className={styles.Items}>
          <li className={styles.Item}>&nbsp;</li>
          {stages.map(({ title, subText }) => (
            <RoadMapItem
              key={title}
              addToReft={addToRefts}
              title={t(title)}
              subText={t(subText)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Roadmap;
