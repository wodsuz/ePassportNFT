import type { Resource } from "./resources.ts";

/** The main guide. It covers the whole topic and links to the details. */
export const completeGuide: Resource = {
  slug: "nft-passport-guide",
  title: "NFT passports: the complete guide",
  answer:
    "An NFT passport is a digital collectible with one owner, recorded on a blockchain. To own one you need a wallet, enough ether for the price and the network fee, and a few safety habits. It never replaces a real passport.",
  description:
    "Everything about NFT passports in one place: how they work, what you need, what they cost, how to check one, keep it safe, sell it or give it away.",
  published: "2026-12-27",
  design: 1,
  sections: [
    {
      heading: "What an NFT passport is",
      text: "An NFT is a token on a blockchain that exists only once. An NFT passport is such a token with the design of a passport. The blockchain records which wallet holds it, and anyone can check that record without asking the maker or a company.",
      link: {
        path: "/resources/what-is-an-nft-passport",
        text: "What is an NFT passport?",
      },
    },
    {
      heading: "What you own, and what you do not",
      text: "Know the difference before you pay for anything.",
      points: [
        "You own the token. You can keep it, send it to someone else or offer it for sale.",
        "You do not automatically own the rights to the picture. The rules of the project decide what you may do with it.",
        "You do not get a travel document. An NFT passport does not prove who you are.",
        "You do not get a promise. Plans on a roadmap can change.",
      ],
    },
    {
      heading: "How it works",
      text: "Three parts work together. The token is the record of who owns what. On Ethereum, most NFTs follow a standard called ERC-721, so that wallets and marketplaces can read them. The files, such as the picture, are usually too large for the blockchain and are stored elsewhere. For ePassport that is IPFS, a network that finds a file by its content. The wallet holds the keys with which you approve a transaction.",
      link: { path: "/glossary", text: "Look up a word in the glossary" },
    },
    {
      heading: "Not the same as an electronic passport",
      text: "The words look alike. An electronic passport, often called an e-passport, is an official travel document with a chip, issued by a state. An NFT passport is a collectible that anyone can design. If you need a document to travel, ask the authority in your country that issues passports.",
    },
    {
      heading: "What you need before you start",
      text: "There is less to prepare than most people think.",
      points: [
        "A wallet that can hold ERC-721 tokens on Ethereum.",
        "The recovery phrase of that wallet, written down and kept offline.",
        "Enough ether for the price and the network fee.",
        "The official address of the project, from a source you trust.",
      ],
    },
    {
      heading: "What it costs",
      text: "Count the network fee and the fees of a later sale, not only the price. An example: you pay 0.05 ether for an NFT and 0.0015 ether for the network. Your total is 0.0515 ether. If a marketplace fee and a royalty together take 7.5% when you sell, you must sell for about 0.0557 ether to get your ether back. These numbers only show how the sum works. Use your own.",
      link: {
        path: "/nft-cost-calculator",
        text: "Do the sum with the NFT cost calculator",
      },
    },
    {
      heading: "How to check one before you buy",
      text: "These checks take a few minutes and stop the most common mistakes.",
      points: [
        "Is the contract address the same as on the official website?",
        "Do the earlier sales look normal, or do the same wallets sell to each other?",
        "Where are the files stored, and who keeps them online?",
        "What do you pay in total, also when you sell?",
        "What exists today, and what is only planned?",
      ],
      link: {
        path: "/nft-checklist",
        text: "Print or download the free checklist",
      },
    },
    {
      heading: "How to keep it safe",
      text: "Most NFTs are not stolen by breaking the blockchain. The owner is tricked into giving access. Never share your recovery phrase, check the address of a website before you connect your wallet, and reject every request you do not understand. Keep the items that matter to you in a separate wallet.",
      link: {
        path: "/resources/keep-your-wallet-safe",
        text: "How do I keep my NFT wallet safe?",
      },
    },
    {
      heading: "Where you see it",
      text: "An NFT shows up in a wallet app that supports it, or on a marketplace when you connect your wallet. When it does not show, it is usually not lost. Often the wrong account or network is open, or the wallet hides NFTs it does not know.",
      link: {
        path: "/how-to/find-your-nft-in-your-wallet",
        text: "Why your NFT does not show in your wallet",
      },
    },
    {
      heading: "Giving it away",
      text: "You need the public address of the other wallet. You pay the network fee, and the person who receives the NFT pays nothing. A confirmed transfer cannot be reversed, so compare the address before you confirm.",
      link: {
        path: "/how-to/give-an-nft-as-a-gift",
        text: "How to give an NFT as a gift",
      },
    },
    {
      heading: "Selling it",
      text: "You list the NFT on a marketplace that supports the collection. The first listing can need an extra transaction to give permission. Look at what similar NFTs were really sold for, and not at what people ask. There may be no buyer at all.",
      link: { path: "/how-to/sell-an-nft", text: "How to sell an NFT" },
    },
    {
      heading: "Reasons not to buy one",
      text: "An NFT passport is not for everyone. Leave it if one of these is true for you.",
      points: [
        "You need the money. The value can fall to nothing.",
        "You mainly expect a profit or a reward.",
        "You need proof of identity or of a trip.",
        "You do not want others to see which items a wallet holds. A public blockchain is open to everyone, also later.",
      ],
    },
    {
      heading: "Where ePassport stands today",
      text: "ePassport is a collection of digital passports as NFTs on Ethereum. Minting is not open yet, and there is no date. Our roadmap goes from the launch to the first minting stage, then rewards and partnerships, stamps from different countries, and a second minting stage. These are plans and not promises. You can look at the designs today and ask us anything.",
      link: { path: "/help", text: "Answers to the first questions" },
    },
  ],
};
