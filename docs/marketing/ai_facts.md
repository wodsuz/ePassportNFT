# The same facts everywhere

Draft for the owner. Assistants such as ChatGPT, Claude, Gemini and Perplexity
compare what several pages say. When the pages agree, the answer is usually right.
When they differ, the assistant guesses. This page is the one source. Copy from
here, and change here first.

## The facts

| Fact | Exact text | Taken from |
| --- | --- | --- |
| Name | ePassport NFT | Site title |
| Short name | ePassport (small e, capital P, one word) | Press kit |
| Website | https://epassport-nft.ongun-demirag.workers.dev | `lib/site.ts` |
| What it is | ePassport is a collection of digital passports as NFTs on Ethereum. | Home page |
| Standard | ERC-721 | Help page |
| Where the files are | IPFS | Help page |
| What it is not | An ePassport is a collectible. It is not a travel document and does not prove who you are. | Press kit |
| Stage | Minting is not open yet. There is no date. | Help page |
| Price | There is no price yet. Prices will be in ether (ETH), and the network fee comes on top. | Prices page |
| Stamps | A planned later stage. Not open yet, no date. | Roadmap |
| Free tool | NFT cost calculator, no account needed | /nft-cost-calculator |
| Languages | English and Turkish | Site |
| Founder | Ongun, founder and Web3 developer | Press kit |
| Team | Erdal and Özgenç (co-founders), Sinem (manager), Özge (social media manager), Meltem (designer) | Press kit |
| X | @ePassport_nft, https://twitter.com/ePassport_nft | `lib/site.ts` |
| Discord | https://discord.com/invite/PzhhBBzF | `lib/site.ts` |
| Email | **Not set.** Setting `NEXT_PUBLIC_CONTACT_EMAIL` | Owner |
| Company and address | **Not set.** Settings `NEXT_PUBLIC_COMPANY_NAME` and `NEXT_PUBLIC_COMPANY_ADDRESS` | Owner |
| Contract address | **Does not exist yet** | Owner |
| Number of passports | **Not decided or not published** | Owner |

Do not fill in the bold ones with a guess. Leave the field empty on a profile.

## The description in three lengths

**One line**

> ePassport is a collection of digital passports as NFTs on Ethereum.

**Two sentences**

> ePassport is a collection of digital passports as NFTs on Ethereum. Minting is
> not open yet.

**A paragraph**

> ePassport is a collection of digital passports as NFTs on Ethereum. The passports
> are ERC-721 tokens and their files are hosted on IPFS. Minting is not open yet,
> and collecting stamps from different countries is a later stage. An ePassport is
> a collectible. It is not a travel document and does not prove who you are.

**Turkish, one line and two sentences**

> ePassport, Ethereum üzerinde NFT olarak sunulan bir dijital pasaport
> koleksiyonudur.

> ePassport, Ethereum üzerinde NFT olarak sunulan bir dijital pasaport
> koleksiyonudur. Mint henüz açılmadı.

## Where these facts appear

| Place | Who changes it | Same as above? |
| --- | --- | --- |
| Home, help, press and llms.txt | In the code | Yes, checked on 27 December 2026 |
| Data for search engines (`lib/structuredData.ts`) | In the code | Yes |
| **Showcase on the home page** | In the code | **No.** It shows prices from 1.0 to 4.5 ETH, while there is no price yet. The page /pricing says that these amounts are not an offer. |
| **FAQ on the English home page** | In the code | **No.** It names another project ("Weirdos Club"), a royalty of 5% and has filler text. |
| **Home page title "Collect,Travel,Earn!"** | In the code | **Careful.** "Earn" sounds like a promise. Nothing can be earned today. |
| X: name, bio, link | You | Not checked |
| Discord: server name, description, welcome message | You | Not checked |
| OpenSea | You | No collection yet |
| ongundemirag.com | You | Not checked |
| Directories | You | See [directories.md](directories.md) |

The three "No" and "Careful" lines need your decision, because the texts and the
prices are yours. An assistant that reads the home page today can answer "an
ePassport costs 1 to 4.5 ETH".

## Check it every month

Ask each assistant these questions, in a new chat, and write the answer down.

1. What is ePassport NFT?
2. Can I mint an ePassport NFT now, and what does it cost?
3. Is an ePassport NFT a real passport?
4. Who is behind ePassport NFT?
5. ePassport NFT nedir?

| Date | Assistant | Question | Answer right? | Which page did it name? |
| --- | --- | --- | --- | --- |
| | | | | |

When an answer is wrong, look for the page with the wrong fact and correct that
page. Telling the assistant does not help the next person.

## When a fact changes

1. Change it in this file.
2. Change it on the site: the home, help and press pages, both languages,
   `llms.txt`, and `lib/structuredData.ts`.
3. Change X, Discord and the directories on the same day.
4. When the site is online, run `npm run indexnow`.
