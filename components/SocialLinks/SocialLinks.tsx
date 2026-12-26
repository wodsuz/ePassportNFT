import React from "react";
import Link from "next/link";

import { Opensea, Twitter, Discord } from "../Icons";
import { trackJoinDiscord, trackVisitOpensea } from "../../lib/analytics";
import { discordUrl, openseaUrl, twitterUrl } from "../../lib/site";

/** The icons have no text, so every link carries its own name. */
const SocialLinks = () => {
  return (
    <>
      <Link
        href={openseaUrl}
        aria-label="OpenSea"
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackVisitOpensea}
      >
        <Opensea />
      </Link>
      <Link
        href={twitterUrl}
        aria-label="ePassport on X"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Twitter />
      </Link>
      <Link
        href={discordUrl}
        aria-label="ePassport on Discord"
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackJoinDiscord}
      >
        <Discord />
      </Link>
    </>
  );
};

export default SocialLinks;
