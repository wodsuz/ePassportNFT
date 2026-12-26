import type { Resource } from "./resources.ts";

/** One page for each thing people want to do with an NFT. */
export const howTo: Resource[] = [
  {
    slug: "give-an-nft-as-a-gift",
    title: "How to give an NFT as a gift",
    answer:
      "Ask your friend for the public address of their wallet, choose send or transfer in your own wallet, and compare the address before you confirm. You pay the network fee. Receiving is free.",
    description:
      "Send an NFT to a friend: what they need first, how the transfer works, who pays the fee and which mistakes cannot be undone.",
    published: "2026-12-26",
    design: 3,
    sections: [
      {
        heading: "Your friend needs a wallet first",
        text: "An NFT always sits in a wallet, so the person you give it to needs one that can hold ERC-721 tokens on Ethereum. Ask them for their public address. It starts with 0x and is safe to share. If they are new to this, set up the wallet together and let them write down the recovery phrase themselves. You should never see it.",
      },
      {
        heading: "Send it",
        text: "Open the NFT in your own wallet or on a marketplace where your wallet is connected, and choose the option to send or transfer it. Paste the address, then compare the first and the last characters with what your friend gave you. Your wallet shows the network fee before you confirm.",
      },
      {
        heading: "Who pays",
        text: "The sender pays the network fee in ether. Receiving is free, so your friend does not need any ether to get the gift. They only need some later, when they want to send or sell it.",
      },
      {
        heading: "What can go wrong",
        text: "A confirmed transfer cannot be reversed. An NFT sent to a wrong address is lost unless the owner of that address sends it back. Do not send it to the deposit address of an exchange either, unless that exchange clearly says it accepts NFTs.",
      },
      {
        heading: "Make it feel like a gift",
        text: "A transfer arrives without a card. Tell your friend that it is coming, and why you chose this design. An ePassport is drawn like a passport, so it suits someone who loves to travel.",
      },
    ],
  },
  {
    slug: "sell-an-nft",
    title: "How to sell an NFT",
    answer:
      "Connect your wallet to a marketplace that supports the collection, set a price and confirm the listing. When someone buys, the marketplace fee and the royalty come off and the rest arrives in your wallet.",
    description:
      "From choosing a price to getting paid: how to list an NFT on a marketplace, which fees come off, and what to check before you sign.",
    published: "2026-12-26",
    design: 5,
    sections: [
      {
        heading: "Know what you need to get back",
        text: "Add up what you paid, including the network fee. Then add the marketplace fee and the royalty that come off the sale. Our NFT cost calculator shows the lowest sale price at which you do not lose ether.",
      },
      {
        heading: "Look at real sales",
        text: "Asking prices say little, because anyone can ask anything. Look at what NFTs from the same collection were really sold for, and how long ago. If there are no recent sales, it may take a long time to find a buyer, or you may not find one.",
      },
      {
        heading: "List it",
        text: "Connect your wallet to a marketplace that supports the collection, open the NFT and choose to list it for sale. Set the price and how long the listing lasts. The first time, your wallet asks you to allow the marketplace to move NFTs of that collection. This is a transaction with its own network fee.",
      },
      {
        heading: "Getting paid",
        text: "When someone buys, the NFT and the payment change hands in one transaction. The fees come off and the rest arrives in your wallet. There is no invoice to wait for.",
      },
      {
        heading: "Watch out for private offers",
        text: "Be careful with buyers who contact you directly and send a link to another website. A real buyer can use the marketplace. Close old listings you forgot about too, so that nobody can buy at a price you no longer want.",
      },
    ],
  },
  {
    slug: "find-your-nft-in-your-wallet",
    title: "Why your NFT does not show in your wallet",
    answer:
      "The NFT is recorded on the blockchain, so it is probably not lost. Usually the transaction is still pending, another account or network is open in the app, or the wallet needs you to import the NFT by hand.",
    description:
      "You own an NFT but cannot see it? Check the transaction, the network and the wallet, and add the NFT by hand if you need to.",
    published: "2026-12-26",
    design: 7,
    sections: [
      {
        heading: "It is probably not lost",
        text: "An NFT is recorded on the blockchain, not inside the wallet app. The app only shows what it finds there. When it shows nothing, the usual cause is the display and not the ownership.",
      },
      {
        heading: "Check the transaction",
        text: "Open the transaction in a block explorer, for example Etherscan for Ethereum. If it is still pending, wait. If it failed, the NFT never moved. If it succeeded, the page shows which address received the token.",
      },
      {
        heading: "Check the address and the network",
        text: "Many wallet apps hold more than one account. Compare the address that received the token with the account that is open now. Also check that the app is set to the right network. An ERC-721 token on Ethereum does not show up while another network is selected.",
      },
      {
        heading: "Add it by hand",
        text: "Many wallets do not show every NFT by themselves, and some hide unknown ones to protect you against spam. Look for an option to import an NFT. You need the contract address of the collection and the number of the token. Both are in the transaction.",
      },
      {
        heading: "The picture is missing",
        text: "Sometimes the name is there but the picture is not. The picture is stored outside the token, for ePassport on IPFS, and can take a while to load. Try again later, or view the NFT on a marketplace.",
      },
      {
        heading: "Do not accept help in private messages",
        text: "People who search for a missing NFT are a target for scammers. Nobody needs your recovery phrase to find a token. The public address is enough.",
      },
    ],
  },
  {
    slug: "check-an-nft-before-you-buy",
    title: "How to check an NFT before you buy it",
    answer:
      "Compare the contract address with the one on the official website of the project. Then look at the sales history, where the files are stored, the total cost with fees, and what exists today instead of what is promised.",
    description:
      "Five checks that take a few minutes: the contract, the seller, the files, the fees and the promises behind an NFT collection.",
    published: "2026-12-26",
    design: 9,
    sections: [
      {
        heading: "Is it the real collection?",
        text: "Copies use the same name and the same pictures. What they cannot copy is the contract address. Find that address on the website or the official channel of the project and compare it with the address on the marketplace.",
      },
      {
        heading: "Who sells it, and what happened before?",
        text: "The page of an NFT shows its history. Look for a normal pattern of owners and prices. The same few wallets selling to each other again and again can be a way to make a price look real.",
      },
      {
        heading: "Where are the files?",
        text: "The token itself is small. The picture is usually stored somewhere else. If it is on a normal server, it disappears when that server stops. On IPFS a file is found by its content, so it cannot be swapped without notice, as long as someone keeps it online.",
      },
      {
        heading: "What do you pay in total?",
        text: "Add the network fee to the price. Then look at the fee and the royalty for the day you may want to sell. Our NFT cost calculator does this for you.",
      },
      {
        heading: "What is promised, and what exists today?",
        text: "Separate what you get now from what is planned. A roadmap is a plan. This is also true for ePassport: minting and stamps are stages on our roadmap that are not open yet. Buy for what is there, and only with money you can afford to lose.",
        link: {
          path: "/nft-checklist",
          text: "Print or download these checks as a free list",
        },
      },
    ],
  },
  {
    slug: "collect-digital-travel-stamps",
    title: "How to collect digital travel stamps",
    answer:
      "Today you can keep a travel book with souvenir stamps, a map, or one photo and one line of text for each trip. Stamps on an ePassport are a later stage on our roadmap. They are not open yet and have no date.",
    description:
      "Paper passport stamps are getting rare. See which ways there are to keep a record of your trips, and what ePassport plans to add.",
    published: "2026-12-26",
    design: 11,
    sections: [
      {
        heading: "Why people miss the stamp",
        text: "A stamp in a passport is a small proof that you were there. At more and more borders the stamp is replaced by a digital record, so the page stays empty. The memory stays, but there is nothing left to show.",
      },
      {
        heading: "What you can do today",
        text: "You can keep a paper travel book and ask for a souvenir stamp at museums, stations and visitor centres that have one. Never put a souvenir stamp in your real passport, because that can make it invalid. You can also mark places on a map, or keep one photo and one line of text for each trip.",
      },
      {
        heading: "What a digital stamp adds",
        text: "A digital collectible on a blockchain has a date and an owner that anyone can check, and it does not depend on one app. It does not prove to an authority that you travelled, and it does not replace a visa or an entry record.",
      },
      {
        heading: "What ePassport plans",
        text: "Stamps are a later stage on our roadmap. The idea is that holders can collect stamps from different countries on their ePassport and share their experiences with others. The minting stage comes first. Neither is open yet, and we do not have a date.",
      },
      {
        heading: "Think about your privacy",
        text: "Everything on a public blockchain can be seen by everyone, also later. Do not share where you are while you are still there, and use a wallet that is not linked to your name if you do not want strangers to follow your trips.",
      },
    ],
  },
];
