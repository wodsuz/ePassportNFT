import type { Resource } from "./resources.ts";

const published = "2026-12-27";

/** One short page for each word of our field, in the order of the alphabet. */
export const glossary: Resource[] = [
  {
    slug: "blockchain",
    title: "What is a blockchain?",
    answer:
      "A blockchain is a list of transactions that many computers keep together. Everyone can read it, new entries are added in blocks, and older entries cannot be changed without the others noticing.",
    description:
      "Blockchain in plain words: who keeps the list, why nobody can quietly change it, and what it has to do with owning an NFT.",
    published,
    sections: [
      {
        heading: "What it has to do with an NFT",
        text: "The blockchain records which wallet holds which NFT. No single company has to confirm it. When an NFT moves, a new entry is added and the old ones stay, so the whole history can be read.",
      },
      {
        heading: "Good to know",
        text: "Public also means public for strangers. Everyone can see what a wallet holds and when it was used. A name is not part of the record, but it can become known, for example when you share your address online.",
      },
    ],
  },
  {
    slug: "erc-721",
    title: "What is ERC-721?",
    answer:
      "ERC-721 is the common standard for NFTs on Ethereum. It lays down how a token with its own number is owned and moved, so that every wallet and marketplace that supports it can work with the NFT.",
    description:
      "ERC-721 in plain words: what the standard for NFTs on Ethereum lays down, and why your wallet has to support it.",
    published,
    sections: [
      {
        heading: "Why a standard helps",
        text: "Without one, every collection would need its own app. With ERC-721, a wallet can show an NFT it has never seen before, and a marketplace can offer it for sale. Every token in a collection has its own number, so no two are the same.",
      },
      {
        heading: "At ePassport",
        text: "The passports are ERC-721 tokens. To own one later, you need an Ethereum wallet that can hold this kind of token.",
        link: { path: "/help", text: "What do I need before I can own one?" },
      },
    ],
  },
  {
    slug: "gas-fee",
    title: "What is a gas fee?",
    answer:
      "A gas fee is what you pay the Ethereum network to carry out a transaction. It is the gas units times the gas price. It goes to the network, not to the seller, and it rises when the network is busy.",
    description:
      "The gas fee in plain words: how it is worked out, who gets it, why it changes and when you lose it. With an example.",
    published,
    sections: [
      {
        heading: "An example",
        text: "A purchase uses 150,000 gas units at a price of 10 gwei. The fee is then 0.0015 ether. At 100 gwei, the same purchase costs 0.015 ether. Your wallet shows the fee before you confirm.",
        link: {
          path: "/nft-cost-calculator",
          text: "Work it out with the NFT cost calculator",
        },
      },
      {
        heading: "Good to know",
        text: "You can lose the fee even when a transaction fails, because the network did the work. The fee does not depend on the price of the NFT, so it weighs most on small purchases. If you are not in a hurry, wait for a quieter moment.",
      },
    ],
  },
  {
    slug: "gwei",
    title: "What is a gwei?",
    answer:
      "A gwei is a billionth of an ether. The price of gas on Ethereum is given in gwei, because the same number in ether would have too many zeros to read.",
    description:
      "Gwei in plain words: how much ether it is, where you see it, and how to turn a gas price in gwei into a fee in ether.",
    published,
    sections: [
      {
        heading: "From gwei to ether",
        text: "Multiply the gas units by the gas price and divide by a billion. For 150,000 units at 20 gwei, that is 3,000,000 gwei, or 0.003 ether.",
        link: {
          path: "/nft-cost-calculator",
          text: "Let the NFT cost calculator do it",
        },
      },
      {
        heading: "Where you see it",
        text: "Your wallet can show the gas price in gwei when you confirm a transaction. A low number means that the network is quiet, and a high number that it is busy. The number can change within minutes.",
      },
    ],
  },
  {
    slug: "ipfs",
    title: "What is IPFS?",
    answer:
      "IPFS is a network for storing files. It finds a file by its content instead of by the address of one server. If the file changes, its address changes too, so nobody can swap it without notice.",
    description:
      "IPFS in plain words: how this network finds a file, why NFT projects store pictures there, and when a file can still disappear.",
    published,
    sections: [
      {
        heading: "Why NFT projects use it",
        text: "A picture is usually too large to store in the token itself. If it is on a normal server, it is gone when that server stops, and the owner of the server can replace it. On IPFS, the token points to exactly one file. The files of ePassport are hosted on IPFS.",
      },
      {
        heading: "Good to know",
        text: "IPFS does not keep a file forever by itself. At least one computer has to keep it online. Before you buy an NFT, ask who does that. A picture on IPFS can also take a while to load.",
        link: {
          path: "/how-to/check-an-nft-before-you-buy",
          text: "How to check an NFT before you buy it",
        },
      },
    ],
  },
  {
    slug: "marketplace",
    title: "What is an NFT marketplace?",
    answer:
      "An NFT marketplace is a website where people list, buy and sell NFTs. You connect your wallet to it. The NFT stays in your wallet until someone buys it, and the marketplace can keep a part of the sale price.",
    description:
      "NFT marketplaces in plain words: what they do, what they keep from a sale, and how to recognise a copy of a collection.",
    published,
    sections: [
      {
        heading: "What you pay there",
        text: "A buyer pays the price and the network fee. A seller can lose a part of the price to the marketplace and to the collection. Both are normally shown before you confirm a listing.",
        link: { path: "/how-to/sell-an-nft", text: "How to sell an NFT" },
      },
      {
        heading: "Good to know",
        text: "Anyone can offer an NFT there, also a copy of a known collection. The name and the picture prove nothing. Compare the contract address with the one on the website of the project.",
      },
    ],
  },
  {
    slug: "minting",
    title: "What is minting?",
    answer:
      "Minting is creating an NFT on the blockchain. The token gets its number and its first owner. The person who mints usually pays a mint price to the project and a network fee.",
    description:
      "Minting in plain words: what happens when an NFT is made, what you pay, and how it differs from buying one from an owner.",
    published,
    sections: [
      {
        heading: "Minting or buying",
        text: "When you mint, you are the first owner and you deal with the project itself. When you buy later, you deal with an owner, often on a marketplace. In both cases a network fee comes on top.",
      },
      {
        heading: "At ePassport",
        text: "Minting is not open yet. It is a stage on our roadmap, after the launch of the collection, and there is no date. If someone offers you an ePassport to mint today, it does not come from us.",
        link: { path: "/help", text: "Can I mint a passport on this website?" },
      },
    ],
  },
  {
    slug: "nft",
    title: "What is an NFT?",
    answer:
      "An NFT is a token on a blockchain that exists only once. NFT stands for non-fungible token, which means that you cannot simply swap it for another one, like you can with coins. The blockchain records who holds it.",
    description:
      "NFT in plain words: what the letters mean, what makes one different from a coin, and what you own when you have one.",
    published,
    sections: [
      {
        heading: "The difference with a coin",
        text: "One ether is worth the same as any other ether. An NFT has its own number and often its own picture, so each one is different. A numbered print is a good comparison: there can be many prints, but only one has number 12.",
      },
      {
        heading: "What you own",
        text: "You own the token, and you can keep it, send it or sell it. The rights to the picture are a separate matter. The rules of the project say what you may do with it.",
        link: {
          path: "/resources/what-is-an-nft-passport",
          text: "What is an NFT passport?",
        },
      },
    ],
  },
  {
    slug: "recovery-phrase",
    title: "What is a recovery phrase?",
    answer:
      "A recovery phrase is a list of words, often 12 or 24, that opens your wallet on any device. Whoever knows the words has full access to everything in it. Never share it and never type it into a website.",
    description:
      "The recovery phrase in plain words: what it opens, how to store it, and why nobody who wants to help you needs it.",
    published,
    sections: [
      {
        heading: "How to keep it",
        text: "Write the words on paper in the right order and keep the paper offline. A photo or a note in the cloud can be read by someone who gets into your account. If you lose both the device and the words, nobody can bring the wallet back.",
      },
      {
        heading: "Who asks for it",
        text: "Scammers. No project, marketplace or support worker needs your recovery phrase, and we will never ask for it. If someone already has your words, move your items to a new wallet at once.",
        link: {
          path: "/resources/keep-your-wallet-safe",
          text: "How do I keep my NFT wallet safe?",
        },
      },
    ],
  },
  {
    slug: "royalty",
    title: "What is an NFT royalty?",
    answer:
      "A royalty is a part of the sale price that goes to the makers of a collection each time an NFT is sold again. The collection sets the percentage, and the seller receives that much less.",
    description:
      "NFT royalties in plain words: who gets them, who pays them, and how to add them up before you set a sale price.",
    published,
    sections: [
      {
        heading: "An example",
        text: "You sell an NFT for 0.1 ether. The royalty is 5% and the marketplace keeps 2.5%. Together that is 0.0075 ether, so 0.0925 ether is left for you.",
        link: {
          path: "/nft-cost-calculator",
          text: "Add it up with the NFT cost calculator",
        },
      },
      {
        heading: "Good to know",
        text: "Not every collection asks for a royalty, and not every marketplace collects it. Look at the numbers on the marketplace you use before you confirm a listing.",
      },
    ],
  },
  {
    slug: "smart-contract",
    title: "What is a smart contract?",
    answer:
      "A smart contract is a program on a blockchain that does what its code says when someone uses it. An NFT collection is such a program. It keeps the list of tokens and their owners.",
    description:
      "Smart contracts in plain words: what they do for an NFT collection, and why the contract address tells you if one is real.",
    published,
    sections: [
      {
        heading: "The contract address",
        text: "Every contract has its own address. A copy of a collection can have the same name and the same pictures, but not the same address. That makes it the best way to check that you are looking at the real one. The contract of ePassport is not public yet, because minting is not open.",
        link: {
          path: "/how-to/check-an-nft-before-you-buy",
          text: "How to check an NFT before you buy it",
        },
      },
      {
        heading: "Good to know",
        text: "It is not a contract in the legal sense. If the code allows something, it happens, also when you did not mean it. So read what your wallet asks before you approve it.",
      },
    ],
  },
  {
    slug: "wallet",
    title: "What is an NFT wallet?",
    answer:
      "An NFT wallet is an app or a device that holds the keys to your address on the blockchain. The NFTs are not inside the app. They are recorded on the blockchain, and the wallet lets you see and move them.",
    description:
      "NFT wallets in plain words: what is inside, which address you can share, and what you need for an NFT on Ethereum.",
    published,
    sections: [
      {
        heading: "What you can share, and what not",
        text: "The public address starts with 0x on Ethereum. You can share it, because it is needed to send you something. The private key and the recovery phrase are secret. With one of these, someone can take everything.",
      },
      {
        heading: "What you need",
        text: "For an NFT on Ethereum, the wallet has to support ERC-721 tokens. To send or sell one, you also need some ether for the network fee. If an NFT does not show up, it is usually not lost.",
        link: {
          path: "/how-to/find-your-nft-in-your-wallet",
          text: "Why your NFT does not show in your wallet",
        },
      },
    ],
  },
];
