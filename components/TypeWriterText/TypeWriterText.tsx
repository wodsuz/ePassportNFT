import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import styles from "./TypeWriterText.module.scss";

import { DefaultButton } from "../Buttons";
import {
  chooseHomeButtons,
  trackFirstUse,
  trackJoinDiscord,
} from "../../lib/analytics";
import { variants, winner, type Variant } from "../../lib/experiment";
import { prefersReducedMotion } from "../../lib/motion";
import { discordUrl } from "../../lib/site";
import { useText } from "../../lib/useText";

import { Akaya_Telivigala } from "next/font/google";
const akaya = Akaya_Telivigala({ subsets: ["latin"], weight: ["400"] });

const FirstText = () => <span>{useText().t("Digital Identity.")}</span>;

// The first text is already on the page, so the animation can load after it.
const Typewriter = dynamic(() => import("typewriter-effect"), {
  ssr: false,
  loading: () => <FirstText />,
});

const changeCursor = (id: string) => {
  if (id === "first") {
    document.querySelector("#mainTitle")!.classList.add(styles.firstCursor);
    document.querySelector("#mainTitle")!.classList.remove(styles.secondCursor);
    document.querySelector("#mainTitle")!.classList.remove(styles.thirdCursor);
  }
  if (id === "second") {
    document.querySelector("#mainTitle")!.classList.remove(styles.firstCursor);
    document.querySelector("#mainTitle")!.classList.add(styles.secondCursor);
    document.querySelector("#mainTitle")!.classList.remove(styles.thirdCursor);
  }
  if (id === "third") {
    document.querySelector("#mainTitle")!.classList.remove(styles.firstCursor);
    document.querySelector("#mainTitle")!.classList.remove(styles.secondCursor);
    document.querySelector("#mainTitle")!.classList.add(styles.thirdCursor);
  }
};

const TypeWriterText = () => {
  const { t } = useText();
  const [typing, setTyping] = useState(false);
  const [buttons, setButtons] = useState<Variant>(winner ?? variants[0]);

  useEffect(() => setTyping(!prefersReducedMotion()), []);
  useEffect(() => setButtons(chooseHomeButtons()), []);

  return (
    <>
      <h1 className={styles.Heading}>
        <span className={`${styles.Title} ${styles.firstCursor}`} id="mainTitle">
          {t("Discover your")}{" "}
          {typing ? (
            <>
              {/* Screen readers get a text that does not keep changing. */}
              <span className={styles.ReadAloud}>{t("Digital Identity.")}</span>
              <span
                className={`${styles.Typed} ${akaya.className}`}
                aria-hidden="true"
              >
                <Typewriter
                  component="span"
                  options={{
                    autoStart: true,
                    loop: true,
                  }}
                  onInit={(typewriter) => {
                    typewriter
                      .callFunction(() => changeCursor("first"))
                      // Already on the page, so it is not typed out again.
                      .pasteString(`<span>${t("Digital Identity.")}</span>`, null)
                      .pauseFor(2000)
                      .deleteAll(100)
                      .callFunction(() => changeCursor("second"))
                      .typeString(`<span>${t("Blockchain Passport.")}</span>`)
                      .pauseFor(2000)
                      .deleteAll(100)
                      .callFunction(() => changeCursor("third"))
                      .typeString(`<span>${t("Collectible Stamps!")}</span>`)
                      .pauseFor(2000)
                      .deleteAll(100)
                      .callFunction(() => changeCursor("first"))
                      .start();
                  }}
                />
              </span>
            </>
          ) : (
            <span className={`${styles.Typed} ${akaya.className}`}>
              {t("Digital Identity.")}
            </span>
          )}
        </span>{" "}
        <span className={styles.SubTitle}>
          {t("Get your virtual NFT passport.")}
        </span>
      </h1>
      <div className={styles.ButtonContainer}>
        <DefaultButton
          text={t("Explore")}
          link="#about"
          onClick={trackFirstUse}
        />
        {buttons === "explore-and-join" && (
          <DefaultButton
            text={t("Join our Discord")}
            link={discordUrl}
            onClick={trackJoinDiscord}
          />
        )}
      </div>
    </>
  );
};

export default TypeWriterText;
