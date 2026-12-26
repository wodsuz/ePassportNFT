import type { Resource } from "../resources.ts";

/** Turkish version of lib/resources.ts, with the same addresses. */
export const resources: Resource[] = [
  {
    slug: "what-is-an-nft-passport",
    title: "NFT pasaport nedir?",
    description:
      "NFT pasaport nedir, sahip olduğunuzda elinizde ne olur ve ne değildir?",
    published: "2026-12-26",
    sections: [
      {
        heading: "Tek sahibi olan bir koleksiyon parçası",
        text: "NFT, blokzincirde yalnızca bir tane bulunan bir token'dır. Blokzincir onu hangi cüzdanın tuttuğunu kaydeder ve bu kaydı herkes kontrol edebilir. NFT pasaport, pasaport görünümünde tasarlanmış böyle bir token'dır.",
      },
      {
        heading: "ePassport nasıl çalışır?",
        text: "Her ePassport, Ethereum üzerinde bir ERC-721 token'ıdır. ERC-721, NFT'lerin yaygın standardıdır; bu nedenle onu destekleyen cüzdanlar ve pazar yerleri pasaportu gösterebilir. Dosyalar IPFS üzerinde barındırılır. Bu ağ, bir dosyayı tek bir sunucunun adresiyle değil, içeriğiyle bulur.",
      },
      {
        heading: "Ne değildir?",
        text: "NFT pasaport bir seyahat belgesi değildir. Kim olduğunuzu kanıtlamaz ve onunla sınırdan geçemezsiniz. Toplanacak, saklanacak, hediye edilecek veya satılacak dijital bir üründür.",
      },
    ],
  },
  {
    slug: "what-does-an-nft-cost",
    title: "Bir NFT gerçekte ne kadar tutar?",
    description:
      "Fiyat, ağ ücreti ve pazar yeri ücreti: NFT mint ederken, alırken veya satarken ne ödersiniz?",
    published: "2026-12-26",
    sections: [
      {
        heading: "Fiyat",
        text: "Ethereum üzerindeki NFT'ler genellikle ether (ETH) ile fiyatlandırılır. Ether'in kendi para biriminizdeki değeri sürekli değişir; karar vermeden önce güncel kura bakın.",
      },
      {
        heading: "Ağ ücreti",
        text: "Ethereum'daki her işlemin, çoğu zaman gas denilen bir ücreti vardır. Bu ücret satıcıya değil ağa gider. Ağ yoğunken ücret yükselir ve işlem başarısız olsa bile ücreti kaybedebilirsiniz.",
      },
      {
        heading: "Satarken ödenen ücretler",
        text: "Pazar yeri satış fiyatının bir bölümünü alabilir, koleksiyon da telif payı isteyebilir. İkisi de normalde ilanı onaylamadan önce gösterilir.",
      },
      {
        heading: "Onaylamadan önce",
        text: "Cüzdanınız siz imzalamadan önce toplam tutarı gösterir. Beklediğiniz tutar değilse işlemi reddedin. Kaybetmeyi göze alabileceğinizden fazlasını harcamayın: Bir NFT'nin değeri sıfıra düşebilir.",
      },
    ],
  },
  {
    slug: "keep-your-wallet-safe",
    title: "NFT cüzdanımı nasıl güvende tutarım?",
    description:
      "Cüzdanınızı ve NFT'lerinizi en yaygın dolandırıcılıklara karşı koruyan basit alışkanlıklar.",
    published: "2026-12-26",
    sections: [
      {
        heading: "Kurtarma ifadenizi asla paylaşmayın",
        text: "Cüzdanınızın kurtarma ifadesi, içindeki her şeye tam erişim sağlar. Hiçbir projenin, pazar yerinin veya destek görevlisinin buna ihtiyacı yoktur. Bir kâğıda yazın, çevrimdışı saklayın ve hiçbir web sitesine girmeyin.",
      },
      {
        heading: "Web sitesinin adresini kontrol edin",
        text: "Dolandırıcılar web sitelerini kopyalar ve özel mesajlarla bağlantı gönderir. Bir projeyi zaten güvendiğiniz bir bağlantıdan açın ve cüzdanınızı bağlamadan önce adresi karşılaştırın.",
      },
      {
        heading: "Neyi imzaladığınızı okuyun",
        text: "Bir imza, başkasına token'larınızı taşıma izni verebilir. Bir isteği anlamıyorsanız reddedin. Her zaman önce sorup sonra yeniden deneyebilirsiniz.",
      },
      {
        heading: "Ayrı bir cüzdan kullanın",
        text: "Birçok koleksiyoncu günlük kullanım için bir cüzdan, saklamak istediği parçalar için başka bir cüzdan kullanır. İlkinde bir sorun çıkarsa ikincisi güvende kalır.",
      },
    ],
  },
];
