import React from "react";
import Link from "next/link";

import { Opensea, Twitter, Discord } from "../Icons";
import { trackJoinDiscord, trackVisitOpensea } from "../../lib/analytics";
import { discordUrl, openseaUrl, twitterUrl } from "../../lib/site";
import { useText } from "../../lib/useText";

/** The icons have no text, so every link carries its own name. */
const SocialLinks = () => {
  const { t } = useText();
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
        aria-label={t("ePassport on X")}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Twitter />
      </Link>
      <Link
        href={discordUrl}
        aria-label={t("ePassport on Discord")}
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
