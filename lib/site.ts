/**
 * Public address of the site. When a domain is connected, change it here and in
 * public/sitemap.xml and public/robots.txt; the tests check that they agree.
 */
export const siteUrl = "https://epassport-nft.ongun-demirag.workers.dev";

export const siteName = "ePassport NFT";

export const discordUrl = "https://discord.com/invite/PzhhBBzF";
export const twitterUrl = "https://twitter.com/ePassport_nft";
export const openseaUrl = "https://opensea.io/";

/** The founder's own site, which shows who is behind the project. */
export const founderUrl = "https://www.ongundemirag.com/";

/** The main guide (lib/completeGuide.ts), which every page links to. */
export const completeGuidePath = "/resources/nft-passport-guide";

/** Full address of a page or file, for canonical links and link previews. */
export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();
