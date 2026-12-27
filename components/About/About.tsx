import React from "react";
import Link from "next/link";
import styles from "./About.module.scss";

import { Carousel } from "../Carousel";
import { DefaultButton } from "../Buttons";
import { trackJoinDiscord } from "../../lib/analytics";
import { completeGuidePath } from "../../lib/site";
import { useText } from "../../lib/useText";

const About = () => {
  const { t, link } = useText();
  return (
    <section className={styles.section} id="about">
      <div className={styles.container}>
        <div className={styles.box}>
          <Carousel />
        </div>
        <div className={styles.box}>
          <h2 className={styles.title}>
            {t("Welcome To")} <br /> ePassport
          </h2>
          <p className={styles.subText}>
            <strong>
              {t(
                "ePassport is a collection of digital passports as NFTs on Ethereum. Minting is not open yet."
              )}
            </strong>
          </p>
          <p className={styles.subText}>
            {t(
              "Your digital passport to the world of unique, mintable NFTs. Our platform allows you to create and own your digital identity in the form of NFT passports, stored as ERC-721 tokens on the Ethereum blockchain and hosted on IPFS. With ePassport, you're not just minting NFTs, you're crafting your unique digital identity. Step into the future of digital ownership with ePassport."
            )}
          </p>
          <p className={styles.subTextLight}>
            {t(
              "Mint your unique NFT passport, own it, trade it, and explore the endless possibilities in the world of digital ownership. Your journey into the future of blockchain technology starts here with ePassport."
            )}
          </p>
          <p className={styles.subTextLight}>
            <Link href={link(completeGuidePath)}>
              {t("Read the complete guide to NFT passports")}
            </Link>
          </p>
          <p className={styles.subTextLight}>
            <Link href={link("/pricing")}>
              {t("See what is free and what has no price yet")}
            </Link>
          </p>
          <div className={styles.buttonContainer}>
            <DefaultButton
              text={t("JOIN OUR DISCORD")}
              link="https://discord.gg/PzhhBBzF"
              onClick={trackJoinDiscord}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
