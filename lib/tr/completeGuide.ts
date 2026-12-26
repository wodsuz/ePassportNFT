import type { Resource } from "../resources.ts";

/** Turkish version of lib/completeGuide.ts, with the same address. */
export const completeGuide: Resource = {
  slug: "nft-passport-guide",
  title: "NFT pasaportları: eksiksiz rehber",
  answer:
    "NFT pasaport, blokzincirde kayıtlı ve tek sahibi olan dijital bir koleksiyon parçasıdır. Edinmek için bir cüzdana, fiyatı ve ağ ücretini karşılayacak ether'e ve birkaç güvenlik alışkanlığına ihtiyacınız var. Gerçek pasaportun yerini asla tutmaz.",
  description:
    "NFT pasaportları hakkında her şey tek yerde: nasıl çalışır, ne gerekir, ne kadar tutar, nasıl kontrol edilir, korunur, satılır veya hediye edilir?",
  published: "2026-12-27",
  design: 1,
  sections: [
    {
      heading: "NFT pasaport nedir?",
      text: "NFT, blokzincirde yalnızca bir tane bulunan bir token'dır. NFT pasaport, pasaport görünümünde tasarlanmış böyle bir token'dır. Blokzincir onu hangi cüzdanın tuttuğunu kaydeder. Bu kaydı, yapımcıya veya bir şirkete sormadan herkes kontrol edebilir.",
      link: {
        path: "/resources/what-is-an-nft-passport",
        text: "NFT pasaport nedir?",
      },
    },
    {
      heading: "Neye sahip olursunuz, neye olmazsınız?",
      text: "Bir ödeme yapmadan önce bu farkı bilin.",
      points: [
        "Token sizindir. Saklayabilir, başkasına gönderebilir veya satışa koyabilirsiniz.",
        "Görselin hakları kendiliğinden sizin olmaz. Onunla ne yapabileceğinizi projenin kuralları belirler.",
        "Bir seyahat belgesi almazsınız. NFT pasaport kim olduğunuzu kanıtlamaz.",
        "Bir söz almazsınız. Yol haritasındaki planlar değişebilir.",
      ],
    },
    {
      heading: "Nasıl çalışır?",
      text: "Üç parça birlikte çalışır. Token, neyin kime ait olduğunun kaydıdır. Ethereum'da NFT'lerin çoğu ERC-721 adlı standarda uyar; böylece cüzdanlar ve pazar yerleri onları okuyabilir. Görsel gibi dosyalar genellikle blokzincir için fazla büyüktür ve başka bir yerde saklanır. ePassport'ta bu yer, dosyaları içeriğiyle bulan bir ağ olan IPFS'tir. Cüzdan ise bir işlemi onayladığınız anahtarları tutar.",
      link: { path: "/glossary", text: "Bir kelimeye sözlükte bakın" },
    },
    {
      heading: "Elektronik pasaportla aynı şey değildir",
      text: "Kelimeler birbirine benzer. Çoğu zaman e-pasaport denilen elektronik pasaport, devletin verdiği çipli ve resmi bir seyahat belgesidir. NFT pasaport ise herkesin tasarlayabileceği bir koleksiyon parçasıdır. Seyahat etmek için belgeye ihtiyacınız varsa ülkenizde pasaport veren kuruma başvurun.",
    },
    {
      heading: "Başlamadan önce ne gerekir?",
      text: "Hazırlanacak şey, çoğu kişinin sandığından azdır.",
      points: [
        "Ethereum üzerindeki ERC-721 token'larını saklayabilen bir cüzdan.",
        "Bu cüzdanın bir kâğıda yazılmış ve çevrimdışı saklanan kurtarma ifadesi.",
        "Fiyatı ve ağ ücretini karşılayacak kadar ether.",
        "Güvendiğiniz bir kaynaktan alınmış, projenin resmi adresi.",
      ],
    },
    {
      heading: "Ne kadar tutar?",
      text: "Yalnızca fiyatı değil, ağ ücretini ve ileride satarken çıkacak ücretleri de sayın. Bir örnek: Bir NFT için 0,05 ether, ağ için 0,0015 ether ödüyorsunuz. Toplamınız 0,0515 ether. Satarken pazar yeri ücreti ve telif payı birlikte %7,5 alıyorsa, ether'inizi geri almak için yaklaşık 0,0557 ether'e satmanız gerekir. Bu sayılar yalnızca hesabın nasıl yapıldığını gösterir. Kendi sayılarınızı kullanın.",
      link: {
        path: "/nft-cost-calculator",
        text: "NFT maliyet hesaplayıcıyla hesaplayın",
      },
    },
    {
      heading: "Almadan önce nasıl kontrol edilir?",
      text: "Bu kontroller birkaç dakika sürer ve en sık yapılan hataları önler.",
      points: [
        "Sözleşme adresi resmi web sitesindekiyle aynı mı?",
        "Önceki satışlar olağan mı, yoksa hep aynı cüzdanlar mı birbirine satıyor?",
        "Dosyalar nerede saklanıyor ve onları kim çevrimiçi tutuyor?",
        "Satarken çıkanlar dahil, toplam ne ödersiniz?",
        "Bugün ne var, ne yalnızca planlanıyor?",
      ],
      link: {
        path: "/nft-checklist",
        text: "Ücretsiz kontrol listesini yazdırın veya indirin",
      },
    },
    {
      heading: "Nasıl güvende tutulur?",
      text: "NFT'lerin çoğu blokzincir kırılarak çalınmaz. Sahibi, erişim vermesi için kandırılır. Kurtarma ifadenizi asla paylaşmayın, cüzdanınızı bağlamadan önce web sitesinin adresini kontrol edin ve anlamadığınız her isteği reddedin. Sizin için önemli parçaları ayrı bir cüzdanda tutun.",
      link: {
        path: "/resources/keep-your-wallet-safe",
        text: "NFT cüzdanımı nasıl güvende tutarım?",
      },
    },
    {
      heading: "Nerede görünür?",
      text: "NFT, onu destekleyen bir cüzdan uygulamasında veya cüzdanınızı bağladığınız bir pazar yerinde görünür. Görünmüyorsa genellikle kaybolmamıştır. Çoğu zaman yanlış hesap veya ağ açıktır ya da cüzdan tanımadığı NFT'leri gizler.",
      link: {
        path: "/how-to/find-your-nft-in-your-wallet",
        text: "NFT'niz cüzdanınızda neden görünmüyor?",
      },
    },
    {
      heading: "Hediye etmek",
      text: "Diğer cüzdanın herkese açık adresi gerekir. Ağ ücretini siz ödersiniz, NFT'yi alan kişi hiçbir şey ödemez. Onaylanmış bir aktarım geri alınamaz; bu yüzden onaylamadan önce adresi karşılaştırın.",
      link: {
        path: "/how-to/give-an-nft-as-a-gift",
        text: "NFT nasıl hediye edilir?",
      },
    },
    {
      heading: "Satmak",
      text: "NFT'yi, koleksiyonu destekleyen bir pazar yerinde listelersiniz. İlk listeleme, izin vermek için ek bir işlem gerektirebilir. İstenen fiyatlara değil, benzer NFT'lerin gerçekte kaça satıldığına bakın. Hiç alıcı çıkmayabilir.",
      link: { path: "/how-to/sell-an-nft", text: "NFT nasıl satılır?" },
    },
    {
      heading: "Almamak için nedenler",
      text: "NFT pasaport herkese göre değildir. Şunlardan biri sizin için geçerliyse almayın.",
      points: [
        "Bu paraya ihtiyacınız var. Değer sıfıra düşebilir.",
        "Asıl beklentiniz kazanç veya ödül.",
        "Kimliğinizi veya bir gezinizi kanıtlamanız gerekiyor.",
        "Bir cüzdanda hangi parçaların olduğunu başkalarının görmesini istemiyorsunuz. Herkese açık bir blokzinciri, daha sonra da olsa, herkes görebilir.",
      ],
    },
    {
      heading: "ePassport bugün hangi aşamada?",
      text: "ePassport, Ethereum üzerinde NFT olarak sunulan bir dijital pasaport koleksiyonudur. Mint henüz açılmadı ve bir tarihi yok. Yol haritamız açılışla başlar; ilk mint aşaması, ödüller ve ortaklıklar, farklı ülkelerden damgalar ve ikinci mint aşamasıyla sürer. Bunlar söz değil, plandır. Bugün tasarımlara bakabilir ve bize her şeyi sorabilirsiniz.",
      link: { path: "/help", text: "İlk soruların yanıtları" },
    },
  ],
};
