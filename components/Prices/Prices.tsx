import React from "react";
import Link from "next/link";
import styles from "./Prices.module.scss";

import { trackJoinDiscord } from "../../lib/analytics";
import { plans } from "../../lib/prices";
import { discordUrl } from "../../lib/site";
import { useText } from "../../lib/useText";

/** What each thing costs, what is included and who it is for. */
const Prices = () => {
  const { t, link } = useText();
  return (
    <div className={styles.list}>
      {plans.map((plan) => (
        <section key={plan.name} className={styles.plan}>
          <h2>{t(plan.name)}</h2>
          <p className={styles.price}>{t(plan.price)}</p>
          <p>{t(plan.audience)}</p>
          <ul>
            {plan.included.map((item) => (
              <li key={item}>{t(item)}</li>
            ))}
          </ul>
          <p className={styles.link}>
            {plan.link.path === discordUrl ? (
              <a
                href={discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackJoinDiscord}
              >
                {t(plan.link.text)}
              </a>
            ) : (
              <Link href={link(plan.link.path)}>{t(plan.link.text)}</Link>
            )}
          </p>
        </section>
      ))}
    </div>
  );
};

export default Prices;
