# ePassport on your other sites

Draft for the owner. No other site has been changed.

**Done on this site:** the team card of Ongun, the press kit and the bottom of the
home page link to ongundemirag.com, so that visitors can see who is behind ePassport.
The address is in `lib/site.ts`.

**Still to do by you:** the way back. This project knows one other site of yours,
ongundemirag.com. Its pages were not opened, so choose the place yourself.

## Where a link helps, and where not

| Place | Link? |
| --- | --- |
| A list of your projects | Yes, with text 1 |
| A page about you or your work with Web3 | Yes, with text 2 |
| An article about NFTs, wallets or fees | Yes, with text 3, when it answers a question of the reader |
| A project about something else | No. The visitor came for something else. |
| The bottom of every page of every site | No. It helps nobody, and search engines may see it as a trick. |

## The texts

**1. In a list of projects**

> **ePassport NFT**: a collection of digital passports as NFTs on Ethereum. Minting
> is not open yet. The guides and the cost calculator are free.

**2. In a text about you**

> I am the founder and Web3 developer of ePassport, a collection of digital passports
> as NFTs on Ethereum.

**3. Under an article**

> Want to know what an NFT costs with all fees? I made a free calculator for it. No
> account needed.

**In Turkish**

> **ePassport NFT**: Ethereum üzerinde NFT olarak sunulan bir dijital pasaport
> koleksiyonu. Mint henüz açılmadı. Rehberler ve maliyet hesaplayıcı ücretsiz.

> NFT'nin tüm ücretlerle birlikte ne kadar tuttuğunu merak mı ediyorsunuz? Bunun için
> ücretsiz bir hesaplayıcı hazırladım. Hesap gerekmez.

## Ready to paste

```html
<a href="https://epassport-nft.ongun-demirag.workers.dev/?utm_source=ongundemirag&amp;utm_medium=referral">ePassport NFT</a>
```

```html
<a href="https://epassport-nft.ongun-demirag.workers.dev/nft-cost-calculator?utm_source=ongundemirag&amp;utm_medium=referral">NFT cost calculator</a>
```

For another site, change `ongundemirag` to its name. For Turkish pages, put `/tr`
before the path.

## Later

- Another project of yours that helps a traveller or an NFT beginner? Then link it
  from the guide where the question comes up, and not from every page.
- When this site gets its own domain, change the links on the other sites too.
