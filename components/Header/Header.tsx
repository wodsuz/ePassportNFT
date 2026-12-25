import React from "react";
import Head from "next/head";
import { absoluteUrl } from "../../lib/site";

const Header = ({
  title,
  content,
  path,
}: {
  title: string;
  content: string;
  path: string;
}) => {
  const currentYear = String(new Date().getFullYear());
  const keywords =
    "NFT, Minting, Digital Art, Blockchain, Cryptocurrency, Ethereum, Smart Contracts, Collectibles, Crypto Art, NFT Marketplace, Arbitrum, ePassport, ePassport NFT";
  const url = absoluteUrl(path);
  const image = absoluteUrl("/assets/hpGif.gif");
  return (
    <Head>
      <title>{title}</title>
      <link rel="canonical" href={url} />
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
      <meta name="robots" content="index, follow" />

      <meta property="og:title" content={title} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={title} />
      <meta property="og:image:width" content="1280" />
      <meta property="og:image:height" content="720" />
      <meta property="og:sitename" content={title} />
      <meta property="og:description" content={content} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content={title} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@ePassport_nft" />
      <meta name="twitter:creator" content="@ePassport_nft" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={content} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={title} />
      <meta name="twitter:image:width" content="1280" />
      <meta name="twitter:image:height" content="720" />
    </Head>
  );
};

export default Header;
