/**
 * Public address of the site. When a domain is connected, change it here and in
 * public/sitemap.xml and public/robots.txt; the tests check that they agree.
 */
export const siteUrl = "https://epassport-nft.ongun-demirag.workers.dev";

export const siteName = "ePassport NFT";

export const discordUrl = "https://discord.com/invite/PzhhBBzF";
export const twitterUrl = "https://twitter.com/ePassport_nft";
export const openseaUrl = "https://opensea.io/";

/** Full address of a page or file, for canonical links and link previews. */
export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();
