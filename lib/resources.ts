import { completeGuide } from "./completeGuide.ts";

export type Resource = {
  slug: string;
  title: string;
  /** Answers the title in a few sentences that make sense when quoted alone. */
  answer: string;
  description: string;
  /** Day the page came online, as year-month-day. */
  published: string;
  /** Number of the passport design shown on the page. */
  design?: number;
  sections: {
    heading: string;
    text: string;
    /** List below the text. */
    points?: string[];
    /** Page with more about this part, as the address of the English version. */
    link?: { path: string; text: string };
  }[];
};

export const resources: Resource[] = [
  completeGuide,
  {
    slug: "what-is-an-nft-passport",
    title: "What is an NFT passport?",
    answer:
      "An NFT passport is a digital collectible with the design of a passport. It is a token on a blockchain with one owner, and anyone can check who holds it. It is not a travel document.",
    description:
      "What an NFT passport is, what you own when you have one, and what it is not.",
    published: "2026-12-25",
    sections: [
      {
        heading: "A collectible with one owner",
        text: "An NFT is a token on a blockchain that exists only once. The blockchain records which wallet holds it, and anyone can check that record. An NFT passport is such a token with the design of a passport.",
      },
      {
        heading: "How ePassport works",
        text: "Each ePassport is an ERC-721 token on Ethereum. ERC-721 is the common standard for NFTs, so wallets and marketplaces that support it can show the passport. The files are hosted on IPFS, a network that finds a file by its content instead of by the address of one server.",
      },
      {
        heading: "What it is not",
        text: "An NFT passport is not a travel document. It does not prove who you are and you cannot cross a border with it. It is a digital item to collect, keep, give away or sell.",
      },
    ],
  },
  {
    slug: "what-does-an-nft-cost",
    title: "What does an NFT really cost?",
    answer:
      "An NFT costs its price plus the network fee. When you sell it, a marketplace fee and a royalty can come off the sale price. Your wallet shows the full amount before you confirm.",
    description:
      "The price, the network fee and the marketplace fee: what you pay when you mint, buy or sell an NFT.",
    published: "2026-12-25",
    sections: [
      {
        heading: "The price",
        text: "NFTs on Ethereum are usually priced in ether (ETH). The value of ether in your own currency changes all the time, so look up the current rate before you decide.",
      },
      {
        heading: "The network fee",
        text: "Every transaction on Ethereum costs a fee, often called gas. It goes to the network and not to the seller. The fee is higher when the network is busy, and you can lose it even when a transaction fails.",
      },
      {
        heading: "Fees when you sell",
        text: "A marketplace can keep a part of the sale price, and a collection can ask for a royalty. Both are normally shown before you confirm the listing.",
      },
      {
        heading: "Before you confirm",
        text: "Your wallet shows the total amount before you sign. If it is not what you expected, reject the transaction. Never spend more than you can afford to lose: the value of an NFT can fall to nothing.",
      },
    ],
  },
  {
    slug: "keep-your-wallet-safe",
    title: "How do I keep my NFT wallet safe?",
    answer:
      "Never share your recovery phrase, check the address of a website before you connect your wallet, and reject every request you do not understand. Keep the items that matter to you in a separate wallet.",
    description:
      "Simple habits that protect your wallet and your NFTs against the most common scams.",
    published: "2026-12-25",
    sections: [
      {
        heading: "Never share your recovery phrase",
        text: "The recovery phrase of your wallet gives full access to everything in it. No project, marketplace or support worker needs it. Write it down, keep it offline and never type it into a website.",
      },
      {
        heading: "Check the address of the website",
        text: "Scammers copy websites and send links in private messages. Open a project through a link you already trust, and compare the address before you connect your wallet.",
      },
      {
        heading: "Read what you sign",
        text: "A signature can give someone permission to move your tokens. If you do not understand a request, reject it. You can always ask first and try again later.",
      },
      {
        heading: "Use a separate wallet",
        text: "Many collectors use one wallet for daily use and another for the items they want to keep. If something goes wrong with the first, the second is still safe.",
      },
    ],
  },
];
