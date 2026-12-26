import React from "react";
import Head from "next/head";
import { StructuredData } from "../StructuredData";
import { languages, locales, localPath } from "../../lib/language";
import { picturePath } from "../../lib/pictureName";
import { absoluteUrl } from "../../lib/site";
import { pageData } from "../../lib/structuredData";
import { useText } from "../../lib/useText";

const Header = ({
  title,
  content,
  path,
}: {
  title: string;
  content: string;
  /**
   * Address of the English version. Left out for error pages, which have no
   * address of their own.
   */
  path?: string;
}) => {
  const currentYear = String(new Date().getFullYear());
  const keywords =
    "NFT, Minting, Digital Art, Blockchain, Cryptocurrency, Ethereum, Smart Contracts, Collectibles, Crypto Art, NFT Marketplace, Arbitrum, ePassport, ePassport NFT";
  const { language, link } = useText();
  const url = path && absoluteUrl(link(path));
  const image = absoluteUrl(picturePath(path ? link(path) : "/"));
  return (
    <>
      <Head>
        <title>{title}</title>
        {url && <link rel="canonical" href={url} />}
        {path &&
          languages.map((other) => (
            <link
              key={other}
              rel="alternate"
              hrefLang={other}
              href={absoluteUrl(localPath(path, other))}
            />
          ))}
        {path && (
          <link rel="alternate" hrefLang="x-default" href={absoluteUrl(path)} />
        )}
        <link
          rel="alternate"
          type="application/rss+xml"
          title="ePassport NFT"
          href={link("/feed.xml")}
        />
        <link rel="icon" href="/favicon.ico" />
        <meta name="msapplication-TileColor" content="#ffebeb" />
        <meta name="theme-color" content="#e2e2e2" />

        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <meta name="keywords" content={keywords} />
        <meta charSet="utf-8" />
        <meta name="last-updated" content={currentYear} />
        <meta name="user-signed-in" content="false" />
        <meta name="description" content={content} />
        <meta name="author" content="ePassport NFT" />
        <meta name="robots" content={url ? "index, follow" : "noindex"} />

        <meta property="og:title" content={title} />
        <meta property="og:type" content="website" />
        {url && <meta property="og:url" content={url} />}
        <meta property="og:image" content={image} />
        <meta property="og:image:alt" content={title} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:sitename" content={title} />
        <meta property="og:description" content={content} />
        <meta property="og:locale" content={locales[language]} />
        <meta property="og:site_name" content={title} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@ePassport_nft" />
        <meta name="twitter:creator" content="@ePassport_nft" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={content} />
        <meta name="twitter:image" content={image} />
        <meta name="twitter:image:alt" content={title} />
        <meta name="twitter:image:width" content="1200" />
        <meta name="twitter:image:height" content="630" />
      </Head>
      {path && (
        <StructuredData
          name="page"
          data={pageData(title, content, link(path), language)}
        />
      )}
    </>
  );
};

export default Header;
