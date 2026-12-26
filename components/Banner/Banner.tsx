import React from "react";
import styles from "./Banner.module.scss";

const BannerImage = ({ src, alt }: { src: string; alt: string }) => (
  <img
    src={src}
    alt={alt}
    width={1045}
    height={1020}
    loading="lazy"
    decoding="async"
  />
);

const Banner = () => {
  return (
    <section className={styles.Section}>
      <div className={styles.ImgContainer}>
        <BannerImage
          src="/assets/Nfts/Group 1.svg"
          alt="Banner first ePassport Image"
        />
        <BannerImage
          src="/assets/Nfts/Group 2.svg"
          alt="Banner second ePassport Image"
        />
        <BannerImage
          src="/assets/Nfts/Group 3.svg"
          alt="Banner third ePassport Image"
        />
        <BannerImage
          src="/assets/Nfts/Group 4.svg"
          alt="Banner fourth ePassport Image"
        />
        <BannerImage
          src="/assets/Nfts/Group 11.svg"
          alt="Banner fifth ePassport Image"
        />
        <BannerImage
          src="/assets/Nfts/Group 7.svg"
          alt="Banner sixth ePassport Image"
        />
      </div>
      <h2 className={styles.Title}>
        Mint Your Virtual <br /> ePassport{" "}
      </h2>
      <div className={styles.BtnContainer}>
        <button type="button" className={styles.JoinNow}>
          Join Now
        </button>
      </div>
    </section>
  );
};

export default Banner;
