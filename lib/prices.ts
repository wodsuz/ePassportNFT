import { completeGuidePath, discordUrl } from "./site.ts";
import type { Text } from "./tr/texts.ts";

export type Plan = {
  name: Text;
  price: Text;
  audience: Text;
  included: Text[];
  /** Page of this site (English address) or full address of another site. */
  link: { path: string; text: Text };
};

/**
 * What the site offers today. When a mint price is decided, change the last one
 * and also lib/help.ts, public/llms.txt and docs/marketing/ai_facts.md.
 */
export const plans: Plan[] = [
  {
    name: "Guides and tools",
    price: "Free",
    audience:
      "For everyone who wants to understand NFTs before paying for one.",
    included: [
      "The complete guide, the how-to pages and the glossary",
      "The NFT cost calculator",
      "The checklist and the cost log to print or download",
      "No account or email address needed",
    ],
    link: {
      path: completeGuidePath,
      text: "Read the complete guide to NFT passports",
    },
  },
  {
    name: "Our Discord",
    price: "Free",
    audience: "For people who want to follow the roadmap or ask a question.",
    included: [
      "Answers from the team and other members",
      "The stage we are at on the roadmap",
      "You need your own Discord account",
    ],
    link: { path: discordUrl, text: "Join our Discord" },
  },
  {
    name: "An ePassport",
    price: "No price yet",
    audience:
      "For collectors who want a digital passport with one owner. Minting is not open yet, so you cannot buy one today.",
    included: [
      "One ERC-721 token on Ethereum",
      "Its files, hosted on IPFS",
      "Yours to keep, give away or sell",
      "Not included: the network fee, which comes on top",
    ],
    link: { path: "/help", text: "Answers to the first questions" },
  },
];
