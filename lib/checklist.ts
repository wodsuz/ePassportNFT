import { localPath, type Language } from "./language.ts";
import { exampleCosts, nftCost, readNumber } from "./nftCost.ts";
import { absoluteUrl } from "./site.ts";

type Checklist = {
  title: string;
  groups: { heading: string; items: string[] }[];
};

export const checklists: Record<Language, Checklist> = {
  en: {
    title: "NFT checklist",
    groups: [
      {
        heading: "Before you connect your wallet",
        items: [
          "I opened the website through a link I already trusted, not from a private message.",
          "I compared the address of the website letter by letter.",
          "My recovery phrase is on paper, offline, and nobody asked me for it.",
        ],
      },
      {
        heading: "Before you buy",
        items: [
          "The contract address is the same as on the official website of the project.",
          "I looked at real sales from the last months, not only at asking prices.",
          "I know where the picture is stored.",
          "I know what exists today and what is only a plan.",
        ],
      },
      {
        heading: "The cost",
        items: [
          "I added the network fee to the price.",
          "I know the marketplace fee and the royalty for the day I want to sell.",
          "I wrote down the lowest sale price at which I do not lose ether.",
          "I can afford to lose the whole amount.",
        ],
      },
      {
        heading: "When you confirm",
        items: [
          "The amount in my wallet is the amount I expected.",
          "I understand what I sign. If not, I reject it and ask.",
        ],
      },
      {
        heading: "Afterwards",
        items: [
          "I checked in a block explorer that the transaction succeeded.",
          "I wrote the purchase in my cost log.",
          "I moved an item I want to keep to a separate wallet.",
        ],
      },
    ],
  },
  tr: {
    title: "NFT kontrol listesi",
    groups: [
      {
        heading: "Cüzdanınızı bağlamadan önce",
        items: [
          "Web sitesini özel bir mesajdan değil, zaten güvendiğim bir bağlantıdan açtım.",
          "Web sitesinin adresini harf harf karşılaştırdım.",
          "Kurtarma ifadem kâğıtta ve çevrimdışı; kimse benden istemedi.",
        ],
      },
      {
        heading: "Almadan önce",
        items: [
          "Sözleşme adresi, projenin resmi web sitesindekiyle aynı.",
          "Yalnızca istenen fiyatlara değil, son aylardaki gerçek satışlara baktım.",
          "Görselin nerede saklandığını biliyorum.",
          "Bugün ne olduğunu ve neyin yalnızca plan olduğunu biliyorum.",
        ],
      },
      {
        heading: "Maliyet",
        items: [
          "Ağ ücretini fiyata ekledim.",
          "Satmak isteyeceğim gün için pazar yeri ücretini ve telif payını biliyorum.",
          "Ether kaybetmediğim en düşük satış fiyatını yazdım.",
          "Tutarın tamamını kaybetmeyi göze alabilirim.",
        ],
      },
      {
        heading: "Onaylarken",
        items: [
          "Cüzdanımdaki tutar, beklediğim tutar.",
          "Neyi imzaladığımı anlıyorum. Anlamıyorsam reddedip soruyorum.",
        ],
      },
      {
        heading: "Sonrasında",
        items: [
          "İşlemin başarılı olduğunu bir blok gezgininde kontrol ettim.",
          "Alımı maliyet kaydıma yazdım.",
          "Saklamak istediğim parçayı ayrı bir cüzdana taşıdım.",
        ],
      },
    ],
  },
};

export const checklistPath = (language: Language) =>
  localPath("/downloads/nft-checklist.txt", language);

export const costLogPath = (language: Language) =>
  localPath("/downloads/nft-cost-log.csv", language);

// Tells Windows programs that the file is UTF-8, for the Turkish letters.
const MARK = "\uFEFF";

/** The checklist as a text file. */
export const checklistText = (language: Language) => {
  const { title, groups } = checklists[language];
  const page = absoluteUrl(localPath("/nft-checklist", language));
  return `${MARK}${[
    `${title} - ePassport NFT`,
    page,
    ...groups.map(({ heading, items }) =>
      [heading, ...items.map((item) => `[ ] ${item}`)].join("\r\n")
    ),
  ].join("\r\n\r\n")}\r\n`;
};

const logColumns: Record<Language, string[]> = {
  en: [
    "Date",
    "NFT and number",
    "Contract address",
    "Transaction",
    "Price (ETH)",
    "Network fee (ETH)",
    "Total (ETH)",
    "Lowest sale price without a loss (ETH)",
    "Value of 1 ETH that day",
    "Notes",
  ],
  tr: [
    "Tarih",
    "NFT ve numarası",
    "Sözleşme adresi",
    "İşlem",
    "Fiyat (ETH)",
    "Ağ ücreti (ETH)",
    "Toplam (ETH)",
    "Zarar etmeden en düşük satış fiyatı (ETH)",
    "O gün 1 ETH'nin değeri",
    "Notlar",
  ],
};

const logNotes: Record<Language, string> = {
  en: "Example with 7.5% in fees. Delete this row.",
  tr: "Ücretler %7,5 olan örnek. Bu satırı silin.",
};

/** An empty log for a spreadsheet, with one example row. */
export const costLog = (language: Language) => {
  const { networkFee, total, breakEven } = nftCost(exampleCosts)!;
  // Spreadsheets in Turkish expect a decimal comma, so columns use a semicolon.
  const separator = language === "tr" ? ";" : ",";
  const number = (value: number) =>
    value.toLocaleString(language, { maximumFractionDigits: 6 });
  const example = [
    "2027-01-15",
    "",
    "",
    "",
    number(readNumber(exampleCosts.price)!),
    number(networkFee),
    number(total),
    number(breakEven),
    "",
    logNotes[language],
  ];
  const row = (cells: string[]) =>
    cells.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(separator);
  return `${MARK}${row(logColumns[language])}\r\n${row(example)}\r\n`;
};
