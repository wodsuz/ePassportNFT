import React from "react";
import styles from "./Team.module.scss";

import { Confetti } from "../Confetti";
import { founderUrl } from "../../lib/site";
import type { Text } from "../../lib/tr/texts";
import { useText } from "../../lib/useText";

const MemberComponent = ({
  img,
  name = " ",
  position,
  website,
}: {
  img: string;
  name: string;
  position: Text;
  website?: string;
}) => {
  const { t } = useText();
  return (
    <div className={styles.Item}>
      <div className={styles.ImageContainer}>
        <img
          src={img}
          alt={name}
          width={1000}
          height={990}
          loading="lazy"
          decoding="async"
        />
      </div>
      <h3 className={styles.Name}>{name}</h3>
      <p className={styles.Position}>{t(position)}</p>
      {website && (
        <a
          className={styles.Website}
          href={website}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("Website of {name}", { name })}
        </a>
      )}
    </div>
  );
};

const Team = () => {
  const { t } = useText();
  return (
    <section className={styles.Section} id="team">
      <Confetti />
      <h2 className={styles.Title}>{t("Team")}</h2>
      <div className={styles.Container}>
        <MemberComponent
          img="/assets/Nfts/bighead-5.svg"
          name="Ongun"
          position="Founder | Web3 Developer"
          website={founderUrl}
        />
        <MemberComponent
          img="/assets/Nfts/bighead-7.svg"
          name="Erdal"
          position="Co-Founder"
        />
        <MemberComponent
          img="/assets/Nfts/bighead-8.svg"
          name="Özgenç"
          position="Co-Founder"
        />
        <MemberComponent
          img="/assets/Nfts/bighead.svg"
          name="Sinem"
          position="Manager"
        />
        <MemberComponent
          img="/assets/Nfts/bighead-9.svg"
          name="Özge"
          position="social media manager"
        />
        <MemberComponent
          img="/assets/Nfts/bighead-3.svg"
          name="Meltem"
          position="Designer"
        />
      </div>
    </section>
  );
};

export default Team;
