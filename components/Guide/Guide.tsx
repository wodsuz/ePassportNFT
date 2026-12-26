import React from "react";
import Link from "next/link";

import { Header } from "../Header";
import { Newsletter } from "../Newsletter";
import { Page } from "../Page";
import { Share } from "../Share";
import { StructuredData } from "../StructuredData";
import type { Section } from "../../lib/guides";
import type { Resource } from "../../lib/resources";
import { resourceData } from "../../lib/structuredData";
import { useText } from "../../lib/useText";

const parents = {
  resources: { name: "Resources", more: "More resources" },
  "how-to": { name: "How to", more: "More how-to pages" },
} as const;

/** One guide, in the part of the site where it belongs. */
const Guide = ({ guide, section }: { guide: Resource; section: Section }) => {
  const { t, link } = useText();
  const { name, more } = parents[section];
  const path = `/${section}/${guide.slug}`;
  return (
    <>
      <Header
        title={`${guide.title} | ePassport NFT`}
        content={guide.description}
        path={path}
      />
      <StructuredData data={resourceData(guide, link(path))} />
      <Page
        title={guide.title}
        path={path}
        parents={[{ name: t(name), path: `/${section}` }]}
      >
        {guide.sections.map(({ heading, text }) => (
          <div key={heading}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </div>
        ))}
        {guide.design && (
          <img
            src={`/assets/Nfts/Group ${guide.design}.svg`}
            alt={t("One of the ePassport designs")}
            width={1045}
            height={1020}
            loading="lazy"
            decoding="async"
          />
        )}
        <Share text={guide.title} />
        <Newsletter />
        <p>
          <Link href={link("/nft-cost-calculator")}>
            {t("Work it out with our NFT cost calculator")}
          </Link>
        </p>
        <p>
          <Link href={link(`/${section}`)}>{t(more)}</Link>
        </p>
      </Page>
    </>
  );
};

export default Guide;
