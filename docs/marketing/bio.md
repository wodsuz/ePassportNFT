# The same bio and link everywhere

Draft for the owner. No profile has been changed. Copy these texts letter by
letter, so that people and assistants see that all profiles are the same project.

## The bio

**English, 134 characters. Fits X (160), Instagram (150), Threads (150) and
Bluesky (256).**

> Digital passports to collect, on Ethereum. Plain guides for beginners. Minting is
> not open yet. We never ask for your recovery phrase.

**Short, 67 characters. For TikTok (80) and other small fields.**

> Digital passports to collect, on Ethereum. Minting is not open yet.

**Turkish, about 135 characters. Only for a separate Turkish account.**

> Ethereum'da toplanan dijital pasaportlar. Yeni başlayanlara ücretsiz rehberler.
> Mint henüz açılmadı. Kurtarma ifadenizi asla istemeyiz.

The limits come from general knowledge. The field on the site itself shows how much
fits.

## The link

There is one main link: **https://epassport-nft.ongun-demirag.workers.dev**

Each profile gets its own ending, so that the site can see where visitors come
from. The page they reach is the same.

| Profile | Link to paste |
| --- | --- |
| X | https://epassport-nft.ongun-demirag.workers.dev?utm_source=x&utm_medium=social |
| Discord | https://epassport-nft.ongun-demirag.workers.dev?utm_source=discord&utm_medium=social |
| Instagram | https://epassport-nft.ongun-demirag.workers.dev?utm_source=instagram&utm_medium=social |
| Threads | https://epassport-nft.ongun-demirag.workers.dev?utm_source=threads&utm_medium=social |
| Bluesky | https://epassport-nft.ongun-demirag.workers.dev?utm_source=bluesky&utm_medium=social |
| TikTok | https://epassport-nft.ongun-demirag.workers.dev?utm_source=tiktok&utm_medium=social |
| YouTube | https://epassport-nft.ongun-demirag.workers.dev?utm_source=youtube&utm_medium=social |
| Facebook | https://epassport-nft.ongun-demirag.workers.dev?utm_source=facebook&utm_medium=social |

Do not use a page with a list of links. The site already has every link, and one
click less is better.

## Name, account and picture

| | Everywhere the same |
| --- | --- |
| Name | ePassport NFT |
| Account | ePassport_nft. Where that is taken or not allowed: epassportnft |
| Picture | The purple passport from `public/assets/hpPoster.svg`, square, on white |
| Not in the name | Emoji, "official", "mint live" |

## The other fields

| Field | Text |
| --- | --- |
| Place | Leave empty |
| Category | Art or collectibles. Never "finance" |
| Email | Only after `NEXT_PUBLIC_CONTACT_EMAIL` is chosen. Use the same address. |
| Discord, description of the server | The short bio |

## For the team

Whoever names the project in a personal profile can use:

> [Role] at ePassport NFT (@ePassport_nft)

Use the roles from the press page: founder and Web3 developer, co-founder, manager,
social media manager, designer.

## Check list

| Profile | Exists? | Name | Bio | Link | Picture | Checked on |
| --- | --- | --- | --- | --- | --- | --- |
| X | Yes | | | | | |
| Discord | Yes | | | | | |
| Instagram | | | | | | |
| Threads | | | | | | |
| Bluesky | | | | | | |
| TikTok | | | | | | |
| YouTube | | | | | | |
| Facebook | | | | | | |
| OpenSea | Not yet | | | | | |

On the site, the links to X and Discord are in `lib/site.ts`. The link to OpenSea
there opens the front page of OpenSea. Change it when the collection exists.

**When minting opens**, change the third sentence of the bio on all profiles on the
same day, and also [ai_facts.md](ai_facts.md).
