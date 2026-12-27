# Cards, flyers and stickers

Draft for the owner. **Nothing has been printed or ordered and no money was spent.**

## Decide this first

A printed address cannot be changed. The codes lead to
`epassport-nft.ongun-demirag.workers.dev`. If you want your own domain, connect it
**before** you print, change `siteUrl` in `lib/site.ts` and make the drawings again.

Repair the weak points of the home page first too, see [message.md](message.md). The
card and the sticker lead there.

## Make the drawings

```
npm run print
```

This writes six files to `docs/marketing/print`, in their real size:

| File | Size | Code leads to | Then to |
| --- | --- | --- | --- |
| `card-en.svg` | 85 x 55 mm | /card | Home page |
| `card-tr.svg` | 85 x 55 mm | /tr/card | Turkish home page |
| `flyer-en.svg` | A6, 105 x 148 mm | /flyer | /nft-checklist |
| `flyer-tr.svg` | A6, 105 x 148 mm | /tr/flyer | /tr/nft-checklist |
| `sticker-en.svg` | 50 x 50 mm | /sticker | Home page |
| `sticker-tr.svg` | 50 x 50 mm | /tr/sticker | Turkish home page |

The tests read every code back and compare it with its address. The drawings were
**not looked at on a screen and not scanned with a phone**. Do both before you order.

The texts are in `lib/printDrawings.ts`, the addresses in `lib/print.ts`.

## The texts

**Card**

> **ePassport**
> Digital passports to collect, on Ethereum. Minting is not open yet.
> [code] Scan to see the designs

> **ePassport**
> Ethereum'da toplanan dijital pasaportlar. Mint henüz açılmadı.
> [kod] Tasarımları görün

There is no name on it. Write yours on the back by hand, or print a back with your
name, your role and one way to reach you.

**Flyer**

> **Before you buy an NFT: five checks**
> 1. Open the website from a link you trust.
> 2. Compare the contract address.
> 3. Look at real sales, not at asking prices.
> 4. Add the network fee to the price.
> 5. Understand what you sign, or reject it.
>
> [code] The full checklist, free to print. No email address needed.
> By ePassport: digital passports to collect, on Ethereum. Minting is not open yet.
> Not a travel document.

> **NFT almadan önce beş kontrol**
> 1. Siteye güvendiğiniz bağlantıdan girin.
> 2. Sözleşme adresini karşılaştırın.
> 3. İstenen fiyata değil, satışlara bakın.
> 4. Ağ ücretini fiyata ekleyin.
> 5. Anlamadığınız isteği imzalamayın.
>
> [kod] Listenin tamamı ücretsiz. E-posta adresi gerekmez.
> ePassport: Ethereum'da toplanan dijital pasaportlar. Mint henüz açılmadı. Seyahat
> belgesi değildir.

**Sticker**

> [code] **ePassport** Digital passports to collect

> [kod] **ePassport** Toplanan dijital pasaportlar

## Count the visits

Each code has its own address that is used nowhere else. A visit to it means that
someone scanned the code. There are two places to look:

1. **Cloudflare**, in the logs of the Worker `epassport-nft`. Search for
   `print-visit`. Behind it is `card`, `flyer` or `sticker`. Cloudflare keeps logs
   for a few days only, so write the number down every week.
2. **Plausible**, once `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` is set. Visits arrive with the
   medium `print` and the source `card`, `flyer` or `sticker`.

One person who scans twice counts twice. No name or address is noted by us.

| Week | Handed out | card | flyer | sticker | Where |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## Where to use them

| What | Where | How many to start |
| --- | --- | --- |
| Card | In a talk with someone, at a meeting about Web3 or travel | 50 |
| Flyer | A hostel, a travel bookshop, a library, a café with a notice board. Ask first. | 30 |
| Sticker | To give away. On your own laptop. Never on things of others. | 20 |

Do not hand out anything at a border, an airport desk or a passport office. People may
think that it is an official document.

## Before you order

- [ ] Print each one on normal paper, in 100% size, and scan it with two phones.
- [ ] Scan the sticker from half a metre and the card in weak light.
- [ ] Open the page behind each code: `/card`, `/flyer`, `/sticker` and the same with
      `/tr`.
- [ ] Ask the printer to turn the letters into shapes. Without the font Outfit, the
      file uses Arial.
- [ ] The background is white, so no extra edge is needed. Add 3 mm on each side when
      the printer asks for it.
- [ ] Look up whether a flyer needs the name and address of the sender in your country.
      This was **not checked**.
- [ ] Ask for the price of the small number first. Print more only when a code was
      used.

After four weeks: fewer than 2 scans for each 100 pieces? Change the text or the
place, and do not simply print more.
