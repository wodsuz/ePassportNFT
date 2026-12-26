import type { Resource } from "../resources.ts";

const published = "2026-12-27";

/** Turkish version of lib/glossary.ts, with the same addresses and order. */
export const glossary: Resource[] = [
  {
    slug: "blockchain",
    title: "Blokzincir nedir?",
    answer:
      "Blokzincir, birçok bilgisayarın birlikte tuttuğu bir işlem listesidir. Herkes okuyabilir, yeni kayıtlar bloklar hâlinde eklenir ve eski kayıtlar diğerleri fark etmeden değiştirilemez.",
    description:
      "Sade bir dille blokzincir: listeyi kim tutar, neden kimse gizlice değiştiremez ve NFT sahibi olmakla ilgisi nedir?",
    published,
    sections: [
      {
        heading: "NFT ile ilgisi nedir?",
        text: "Blokzincir, hangi NFT'yi hangi cüzdanın tuttuğunu kaydeder. Bunu tek bir şirketin onaylaması gerekmez. Bir NFT el değiştirdiğinde yeni bir kayıt eklenir, eskiler kalır; böylece bütün geçmiş okunabilir.",
      },
      {
        heading: "Bilmekte yarar var",
        text: "Herkese açık olması, yabancılara da açık olması demektir. Bir cüzdanda ne olduğunu ve cüzdanın ne zaman kullanıldığını herkes görebilir. Kayıtta ad yazmaz ama örneğin adresinizi internette paylaşırsanız kime ait olduğu anlaşılabilir.",
      },
    ],
  },
  {
    slug: "erc-721",
    title: "ERC-721 nedir?",
    answer:
      "ERC-721, Ethereum üzerindeki NFT'lerin yaygın standardıdır. Kendi numarası olan bir token'ın nasıl sahiplenileceğini ve aktarılacağını belirler. Böylece onu destekleyen her cüzdan ve pazar yeri NFT ile çalışabilir.",
    description:
      "Sade bir dille ERC-721: Ethereum'daki NFT standardı neyi belirler ve cüzdanınızın onu neden desteklemesi gerekir?",
    published,
    sections: [
      {
        heading: "Standart neden işe yarar?",
        text: "Standart olmasaydı her koleksiyonun kendi uygulaması gerekirdi. ERC-721 sayesinde bir cüzdan daha önce hiç görmediği bir NFT'yi gösterebilir, bir pazar yeri de onu satışa sunabilir. Koleksiyondaki her token'ın kendi numarası vardır; hiçbiri diğerinin aynısı değildir.",
      },
      {
        heading: "ePassport'ta",
        text: "Pasaportlar ERC-721 token'larıdır. İleride bir tane edinmek için bu tür token'ları saklayabilen bir Ethereum cüzdanı gerekir.",
        link: {
          path: "/help",
          text: "Pasaport sahibi olmadan önce neye ihtiyacım var?",
        },
      },
    ],
  },
  {
    slug: "gas-fee",
    title: "Gas ücreti nedir?",
    answer:
      "Gas ücreti, bir işlemin yapılması için Ethereum ağına ödediğiniz ücrettir. Gas miktarı ile gas fiyatının çarpımıdır. Satıcıya değil ağa gider ve ağ yoğunken yükselir.",
    description:
      "Sade bir dille gas ücreti: nasıl hesaplanır, kime gider, neden değişir ve ne zaman kaybedilir? Örnekle.",
    published,
    sections: [
      {
        heading: "Bir örnek",
        text: "Bir alım, 10 gwei fiyatla 150.000 gas kullanıyor. Ücret 0,0015 ether olur. 100 gwei'de aynı alımın ücreti 0,015 ether'dir. Cüzdanınız siz onaylamadan önce ücreti gösterir.",
        link: {
          path: "/nft-cost-calculator",
          text: "NFT maliyet hesaplayıcıyla hesaplayın",
        },
      },
      {
        heading: "Bilmekte yarar var",
        text: "Ağ işi yaptığı için, işlem başarısız olsa bile ücreti kaybedebilirsiniz. Ücret, NFT'nin fiyatına bağlı değildir; bu yüzden en çok küçük alımlarda hissedilir. Aceleniz yoksa ağın daha sakin olduğu bir anı bekleyin.",
      },
    ],
  },
  {
    slug: "gwei",
    title: "Gwei nedir?",
    answer:
      "Gwei, ether'in milyarda biridir. Ethereum'da gas fiyatı gwei ile verilir, çünkü aynı sayıyı ether olarak yazmak okunmayacak kadar çok sıfır gerektirir.",
    description:
      "Sade bir dille gwei: ne kadar ether eder, nerede görülür ve gwei cinsinden gas fiyatı ether'e nasıl çevrilir?",
    published,
    sections: [
      {
        heading: "Gwei'den ether'e",
        text: "Gas miktarını gas fiyatıyla çarpın ve bir milyara bölün. 20 gwei'den 150.000 gas, 3.000.000 gwei yani 0,003 ether eder.",
        link: {
          path: "/nft-cost-calculator",
          text: "Hesabı NFT maliyet hesaplayıcıya bırakın",
        },
      },
      {
        heading: "Nerede görürsünüz?",
        text: "Bir işlemi onaylarken cüzdanınız gas fiyatını gwei olarak gösterebilir. Düşük sayı ağın sakin, yüksek sayı yoğun olduğu anlamına gelir. Sayı birkaç dakika içinde değişebilir.",
      },
    ],
  },
  {
    slug: "ipfs",
    title: "IPFS nedir?",
    answer:
      "IPFS, dosya saklamak için kullanılan bir ağdır. Bir dosyayı tek bir sunucunun adresiyle değil, içeriğiyle bulur. Dosya değişirse adresi de değişir; bu yüzden kimse onu fark edilmeden değiştiremez.",
    description:
      "Sade bir dille IPFS: bu ağ bir dosyayı nasıl bulur, NFT projeleri görselleri neden orada saklar ve bir dosya ne zaman kaybolabilir?",
    published,
    sections: [
      {
        heading: "NFT projeleri neden kullanır?",
        text: "Bir görsel genellikle token'ın içinde saklanamayacak kadar büyüktür. Sıradan bir sunucudaysa o sunucu kapandığında kaybolur, sunucunun sahibi onu değiştirebilir de. IPFS'te token tam olarak tek bir dosyayı gösterir. ePassport'un dosyaları IPFS üzerinde barındırılır.",
      },
      {
        heading: "Bilmekte yarar var",
        text: "IPFS bir dosyayı kendiliğinden sonsuza kadar saklamaz. En az bir bilgisayarın onu çevrimiçi tutması gerekir. NFT almadan önce bunu kimin yaptığını sorun. IPFS'teki bir görselin yüklenmesi de zaman alabilir.",
        link: {
          path: "/how-to/check-an-nft-before-you-buy",
          text: "Almadan önce bir NFT nasıl kontrol edilir?",
        },
      },
    ],
  },
  {
    slug: "marketplace",
    title: "NFT pazar yeri nedir?",
    answer:
      "NFT pazar yeri, insanların NFT listelediği, alıp sattığı bir web sitesidir. Cüzdanınızı ona bağlarsınız. NFT, biri satın alana kadar cüzdanınızda kalır; pazar yeri satış fiyatının bir bölümünü alabilir.",
    description:
      "Sade bir dille NFT pazar yerleri: ne yaparlar, satıştan ne alırlar ve bir koleksiyonun kopyası nasıl anlaşılır?",
    published,
    sections: [
      {
        heading: "Orada ne ödersiniz?",
        text: "Alıcı, fiyatı ve ağ ücretini öder. Satıcının aldığı tutardan pazar yeri ve koleksiyon için bir bölüm düşülebilir. İkisi de normalde ilanı onaylamadan önce gösterilir.",
        link: { path: "/how-to/sell-an-nft", text: "NFT nasıl satılır?" },
      },
      {
        heading: "Bilmekte yarar var",
        text: "Orada herkes NFT sunabilir, bilinen bir koleksiyonun kopyasını da. Ad ve görsel hiçbir şeyi kanıtlamaz. Sözleşme adresini projenin web sitesindeki adresle karşılaştırın.",
      },
    ],
  },
  {
    slug: "minting",
    title: "Mint etmek nedir?",
    answer:
      "Mint etmek, blokzincirde bir NFT oluşturmaktır. Token numarasını ve ilk sahibini alır. Mint eden kişi genellikle projeye bir mint fiyatı, ağa da bir ücret öder.",
    description:
      "Sade bir dille mint: NFT oluşturulurken ne olur, ne ödersiniz ve bir sahibinden satın almaktan farkı nedir?",
    published,
    sections: [
      {
        heading: "Mint etmek mi, satın almak mı?",
        text: "Mint ettiğinizde ilk sahip sizsinizdir ve doğrudan projeyle işlem yaparsınız. Daha sonra satın aldığınızda ise çoğu zaman bir pazar yerinde, bir sahibiyle işlem yaparsınız. İki durumda da ağ ücreti eklenir.",
      },
      {
        heading: "ePassport'ta",
        text: "Mint henüz açılmadı. Yol haritamızda koleksiyonun açılışından sonra gelen bir aşamadır ve bir tarihi yoktur. Biri size bugün mint edilecek bir ePassport sunuyorsa bu bizden gelmiyordur.",
        link: {
          path: "/help",
          text: "Bu web sitesinde pasaport mint edebilir miyim?",
        },
      },
    ],
  },
  {
    slug: "nft",
    title: "NFT nedir?",
    answer:
      "NFT, blokzincirde yalnızca bir tane bulunan bir token'dır. Adı, İngilizce non-fungible token sözünden gelir: madeni paralar gibi bir başkasıyla birebir değiştirilemez. Kimin tuttuğunu blokzincir kaydeder.",
    description:
      "Sade bir dille NFT: harfler ne anlama gelir, onu bir paradan ayıran nedir ve bir NFT'niz olduğunda neye sahip olursunuz?",
    published,
    sections: [
      {
        heading: "Paradan farkı",
        text: "Bir ether, başka herhangi bir ether ile aynı değerdedir. Bir NFT'nin ise kendi numarası ve çoğu zaman kendi görseli vardır; yani her biri farklıdır. Numaralı bir baskı iyi bir benzetmedir: Çok sayıda baskı olabilir ama 12 numara yalnızca bir tanedir.",
      },
      {
        heading: "Neye sahip olursunuz?",
        text: "Token sizindir; saklayabilir, gönderebilir veya satabilirsiniz. Görselin hakları ayrı bir konudur. Onunla ne yapabileceğinizi projenin kuralları söyler.",
        link: {
          path: "/resources/what-is-an-nft-passport",
          text: "NFT pasaport nedir?",
        },
      },
    ],
  },
  {
    slug: "recovery-phrase",
    title: "Kurtarma ifadesi nedir?",
    answer:
      "Kurtarma ifadesi, cüzdanınızı her cihazda açan, çoğu zaman 12 veya 24 kelimelik bir listedir. Kelimeleri bilen kişi içindeki her şeye tam erişir. Asla paylaşmayın ve hiçbir web sitesine yazmayın.",
    description:
      "Sade bir dille kurtarma ifadesi: neyi açar, nasıl saklanır ve size yardım etmek isteyen kimsenin buna neden ihtiyacı yoktur?",
    published,
    sections: [
      {
        heading: "Nasıl saklanır?",
        text: "Kelimeleri doğru sırayla bir kâğıda yazın ve kâğıdı çevrimdışı saklayın. Bulut hesabınıza giren biri oradaki bir fotoğrafı veya notu okuyabilir. Hem cihazı hem kelimeleri kaybederseniz cüzdanı kimse geri getiremez.",
      },
      {
        heading: "Kim ister?",
        text: "Dolandırıcılar. Hiçbir projenin, pazar yerinin veya destek görevlisinin kurtarma ifadenize ihtiyacı yoktur ve biz de asla istemeyiz. Kelimeleriniz birinin eline geçtiyse parçalarınızı hemen yeni bir cüzdana taşıyın.",
        link: {
          path: "/resources/keep-your-wallet-safe",
          text: "NFT cüzdanımı nasıl güvende tutarım?",
        },
      },
    ],
  },
  {
    slug: "royalty",
    title: "NFT telif payı nedir?",
    answer:
      "Telif payı, bir NFT her yeniden satıldığında satış fiyatından koleksiyonun yapımcılarına giden bölümdür. Yüzdesini koleksiyon belirler; satıcının eline o kadar az geçer.",
    description:
      "Sade bir dille NFT telif payı: kime gider, kim öder ve satış fiyatı belirlemeden önce nasıl hesaba katılır?",
    published,
    sections: [
      {
        heading: "Bir örnek",
        text: "Bir NFT'yi 0,1 ether'e satıyorsunuz. Telif payı %5, pazar yerinin payı %2,5. Birlikte 0,0075 ether eder; size 0,0925 ether kalır.",
        link: {
          path: "/nft-cost-calculator",
          text: "NFT maliyet hesaplayıcıyla toplayın",
        },
      },
      {
        heading: "Bilmekte yarar var",
        text: "Her koleksiyon telif payı istemez, her pazar yeri de onu tahsil etmez. Bir ilanı onaylamadan önce kullandığınız pazar yerindeki sayılara bakın.",
      },
    ],
  },
  {
    slug: "smart-contract",
    title: "Akıllı sözleşme nedir?",
    answer:
      "Akıllı sözleşme, blokzincirde çalışan ve biri kullandığında kodunda yazanı yapan bir programdır. NFT koleksiyonu da böyle bir programdır. Token'ların ve sahiplerinin listesini tutar.",
    description:
      "Sade bir dille akıllı sözleşme: bir NFT koleksiyonu için ne yapar ve sözleşme adresi gerçeği kopyadan nasıl ayırır?",
    published,
    sections: [
      {
        heading: "Sözleşme adresi",
        text: "Her sözleşmenin kendi adresi vardır. Bir koleksiyonun kopyası aynı ada ve aynı görsellere sahip olabilir ama aynı adrese sahip olamaz. Gerçeğine baktığınızdan emin olmanın en iyi yolu budur. Mint açılmadığı için ePassport'un sözleşmesi henüz yayımlanmadı.",
        link: {
          path: "/how-to/check-an-nft-before-you-buy",
          text: "Almadan önce bir NFT nasıl kontrol edilir?",
        },
      },
      {
        heading: "Bilmekte yarar var",
        text: "Hukuki anlamda bir sözleşme değildir. Kod bir şeye izin veriyorsa, siz bunu istememiş olsanız da gerçekleşir. Bu yüzden onaylamadan önce cüzdanınızın ne sorduğunu okuyun.",
      },
    ],
  },
  {
    slug: "wallet",
    title: "NFT cüzdanı nedir?",
    answer:
      "NFT cüzdanı, blokzincirdeki adresinizin anahtarlarını tutan bir uygulama veya cihazdır. NFT'ler uygulamanın içinde değildir. Blokzincirde kayıtlıdır; cüzdan onları görmenizi ve taşımanızı sağlar.",
    description:
      "Sade bir dille NFT cüzdanı: içinde ne var, hangi adres paylaşılabilir ve Ethereum'daki bir NFT için ne gerekir?",
    published,
    sections: [
      {
        heading: "Neyi paylaşabilirsiniz, neyi paylaşamazsınız?",
        text: "Herkese açık adres Ethereum'da 0x ile başlar. Paylaşabilirsiniz, çünkü size bir şey göndermek için gereklidir. Özel anahtar ve kurtarma ifadesi gizlidir. Bunlardan biriyle her şeyiniz alınabilir.",
      },
      {
        heading: "Ne gerekir?",
        text: "Ethereum'daki bir NFT için cüzdanın ERC-721 token'larını desteklemesi gerekir. Göndermek veya satmak için ağ ücretini karşılayacak biraz ether de gerekir. Bir NFT görünmüyorsa genellikle kaybolmamıştır.",
        link: {
          path: "/how-to/find-your-nft-in-your-wallet",
          text: "NFT'niz cüzdanınızda neden görünmüyor?",
        },
      },
    ],
  },
];
