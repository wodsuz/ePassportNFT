import React from "react";
import styles from "./PressPictures.module.scss";

import { useText } from "../../lib/useText";

const pictures = [
  { file: "hpPoster.svg", name: "Passport drawing", width: 1280, height: 720 },
  { file: "hpGif.gif", name: "Moving passport", width: 1280, height: 720 },
  { file: "Nfts/Group 1.svg", name: "Design 1", width: 1045, height: 1020 },
  { file: "Nfts/Group 2.svg", name: "Design 2", width: 1045, height: 1020 },
  { file: "Nfts/Group 3.svg", name: "Design 3", width: 1045, height: 1020 },
  { file: "Nfts/Group 4.svg", name: "Design 4", width: 1045, height: 1020 },
] as const;

/** Pictures for journalists, each with a link to the original file. */
const PressPictures = () => {
  const { t } = useText();
  return (
    <div className={styles.pictures}>
      {pictures.map(({ file, name, width, height }) => (
        <a key={file} href={`/assets/${file}`} download>
          <img
            src={`/assets/${file}`}
            alt=""
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
          />
          {t(name)} ({file.split(".")[1].toUpperCase()})
        </a>
      ))}
    </div>
  );
};

export default PressPictures;
