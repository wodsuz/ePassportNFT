import type { Resource } from "../resources.ts";

/** Turkish version of lib/howTo.ts, with the same addresses. */
export const howTo: Resource[] = [
  {
    slug: "give-an-nft-as-a-gift",
    title: "NFT nasıl hediye edilir?",
    answer:
      "Arkadaşınızdan cüzdanının herkese açık adresini isteyin, kendi cüzdanınızda gönder veya aktar seçeneğini seçin ve onaylamadan önce adresi karşılaştırın. Ağ ücretini siz ödersiniz. Almak ücretsizdir.",
    description:
      "Bir arkadaşınıza NFT gönderin: önce neye ihtiyacı var, aktarım nasıl yapılır, ücreti kim öder ve hangi hatalar geri alınamaz?",
    published: "2026-12-26",
    design: 3,
    sections: [
      {
        heading: "Önce arkadaşınızın bir cüzdanı olmalı",
        text: "NFT her zaman bir cüzdanda durur. Bu nedenle hediye edeceğiniz kişinin, Ethereum üzerindeki ERC-721 token'larını saklayabilen bir cüzdanı olmalı. Ondan herkese açık adresini isteyin. Bu adres 0x ile başlar ve paylaşılması güvenlidir. Bu konuda yeniyse cüzdanı birlikte kurun ve kurtarma ifadesini kendisi yazsın. Siz bu ifadeyi hiç görmemelisiniz.",
      },
      {
        heading: "Gönderin",
        text: "NFT'yi kendi cüzdanınızda veya cüzdanınızın bağlı olduğu bir pazar yerinde açın ve gönderme ya da aktarma seçeneğini seçin. Adresi yapıştırın, sonra ilk ve son karakterleri arkadaşınızın verdiği adresle karşılaştırın. Cüzdanınız siz onaylamadan önce ağ ücretini gösterir.",
      },
      {
        heading: "Ücreti kim öder?",
        text: "Ağ ücretini gönderen kişi ether ile öder. Almak ücretsizdir, yani arkadaşınızın hediyeyi almak için ether'e ihtiyacı yoktur. Yalnızca daha sonra göndermek veya satmak isterse biraz gerekir.",
      },
      {
        heading: "Ne ters gidebilir?",
        text: "Onaylanmış bir aktarım geri alınamaz. Yanlış adrese gönderilen bir NFT, o adresin sahibi geri göndermedikçe kaybolur. Açıkça NFT kabul ettiğini söylemeyen bir borsanın yatırma adresine de göndermeyin.",
      },
      {
        heading: "Hediye gibi hissettirin",
        text: "Aktarım, yanında bir kartla gelmez. Arkadaşınıza hediyenin geleceğini ve bu tasarımı neden seçtiğinizi söyleyin. ePassport bir pasaport gibi çizilmiştir; gezmeyi seven birine yakışır.",
      },
    ],
  },
  {
    slug: "sell-an-nft",
    title: "NFT nasıl satılır?",
    answer:
      "Cüzdanınızı koleksiyonu destekleyen bir pazar yerine bağlayın, fiyatı belirleyin ve ilanı onaylayın. Biri satın aldığında pazar yeri ücreti ve telif payı düşülür, kalanı cüzdanınıza gelir.",
    description:
      "Fiyat belirlemekten ödemeyi almaya: NFT pazar yerinde nasıl listelenir, hangi ücretler düşülür ve imzadan önce neye bakılır?",
    published: "2026-12-26",
    design: 5,
    sections: [
      {
        heading: "Geri almanız gereken tutarı bilin",
        text: "Ağ ücreti dahil ne ödediğinizi toplayın. Sonra satıştan düşülecek pazar yeri ücretini ve telif payını ekleyin. NFT maliyet hesaplayıcımız, ether kaybetmediğiniz en düşük satış fiyatını gösterir.",
      },
      {
        heading: "Gerçek satışlara bakın",
        text: "İstenen fiyatlar pek bir şey söylemez, çünkü herkes istediği fiyatı yazabilir. Aynı koleksiyondaki NFT'lerin gerçekte kaça ve ne zaman satıldığına bakın. Yakın zamanda satış yoksa alıcı bulmak uzun sürebilir veya hiç bulamayabilirsiniz.",
      },
      {
        heading: "Listeleyin",
        text: "Cüzdanınızı koleksiyonu destekleyen bir pazar yerine bağlayın, NFT'yi açın ve satışa koymayı seçin. Fiyatı ve ilanın süresini belirleyin. İlk seferde cüzdanınız, pazar yerinin o koleksiyondaki NFT'leri taşımasına izin vermenizi ister. Bu, kendi ağ ücreti olan ayrı bir işlemdir.",
      },
      {
        heading: "Ödemeyi almak",
        text: "Biri satın aldığında NFT ve ödeme tek bir işlemde el değiştirir. Ücretler düşülür, kalanı cüzdanınıza gelir. Beklemeniz gereken bir fatura yoktur.",
      },
      {
        heading: "Özel tekliflere dikkat edin",
        text: "Size doğrudan ulaşıp başka bir web sitesinin bağlantısını gönderen alıcılara karşı dikkatli olun. Gerçek bir alıcı pazar yerini kullanabilir. Unuttuğunuz eski ilanları da kapatın; böylece kimse artık istemediğiniz bir fiyattan satın alamaz.",
      },
    ],
  },
  {
    slug: "find-your-nft-in-your-wallet",
    title: "NFT'niz cüzdanınızda neden görünmüyor?",
    answer:
      "NFT blokzincirde kayıtlıdır, yani büyük olasılıkla kaybolmadı. Genellikle işlem hâlâ bekliyordur, uygulamada başka bir hesap veya ağ açıktır ya da NFT'yi cüzdana elle eklemeniz gerekir.",
    description:
      "Bir NFT'niz var ama göremiyor musunuz? İşlemi, ağı ve cüzdanı kontrol edin, gerekirse NFT'yi elle ekleyin.",
    published: "2026-12-26",
    design: 7,
    sections: [
      {
        heading: "Büyük olasılıkla kaybolmadı",
        text: "NFT, cüzdan uygulamasının içinde değil blokzincirde kayıtlıdır. Uygulama yalnızca orada bulduğunu gösterir. Hiçbir şey göstermiyorsa sorun genellikle sahiplikte değil görüntülemededir.",
      },
      {
        heading: "İşlemi kontrol edin",
        text: "İşlemi bir blok gezgininde açın, örneğin Ethereum için Etherscan'de. Hâlâ bekliyorsa siz de bekleyin. Başarısız olduysa NFT hiç taşınmamıştır. Başarılı olduysa sayfa, token'ı hangi adresin aldığını gösterir.",
      },
      {
        heading: "Adresi ve ağı kontrol edin",
        text: "Birçok cüzdan uygulamasında birden fazla hesap bulunur. Token'ı alan adresi şu anda açık olan hesapla karşılaştırın. Uygulamada doğru ağın seçili olduğuna da bakın. Ethereum'daki bir ERC-721 token'ı, başka bir ağ seçiliyken görünmez.",
      },
      {
        heading: "Elle ekleyin",
        text: "Birçok cüzdan her NFT'yi kendiliğinden göstermez, bazıları da sizi istenmeyen içerikten korumak için bilinmeyenleri gizler. NFT içe aktarma seçeneğini arayın. Koleksiyonun sözleşme adresi ve token numarası gerekir. İkisi de işlemde yazar.",
      },
      {
        heading: "Görsel yok",
        text: "Bazen ad görünür ama görsel görünmez. Görsel token'ın dışında, ePassport'ta IPFS üzerinde saklanır ve yüklenmesi zaman alabilir. Daha sonra yeniden deneyin veya NFT'ye bir pazar yerinde bakın.",
      },
      {
        heading: "Özel mesajla gelen yardımı kabul etmeyin",
        text: "Kayıp bir NFT arayanlar dolandırıcıların hedefidir. Bir token'ı bulmak için kimsenin kurtarma ifadenize ihtiyacı yoktur. Herkese açık adres yeterlidir.",
      },
    ],
  },
  {
    slug: "check-an-nft-before-you-buy",
    title: "Almadan önce bir NFT nasıl kontrol edilir?",
    answer:
      "Sözleşme adresini projenin resmi web sitesindeki adresle karşılaştırın. Sonra satış geçmişine, dosyaların nerede saklandığına, ücretlerle birlikte toplam maliyete ve vaat edilene değil bugün var olana bakın.",
    description:
      "Birkaç dakika süren beş kontrol: NFT koleksiyonunun sözleşmesi, satıcısı, dosyaları, ücretleri ve verdiği sözler.",
    published: "2026-12-26",
    design: 9,
    sections: [
      {
        heading: "Gerçek koleksiyon mu?",
        text: "Kopyalar aynı adı ve aynı görselleri kullanır. Kopyalayamadıkları şey sözleşme adresidir. Bu adresi projenin web sitesinde veya resmi kanalında bulun ve pazar yerindeki adresle karşılaştırın.",
      },
      {
        heading: "Kim satıyor, daha önce ne oldu?",
        text: "Bir NFT'nin sayfası geçmişini gösterir. Sahiplerde ve fiyatlarda olağan bir seyir arayın. Hep aynı birkaç cüzdanın birbirine satması, bir fiyatı gerçek göstermenin yolu olabilir.",
      },
      {
        heading: "Dosyalar nerede?",
        text: "Token'ın kendisi küçüktür. Görsel genellikle başka bir yerde saklanır. Sıradan bir sunucudaysa o sunucu kapandığında kaybolur. IPFS'te dosya içeriğiyle bulunur; bu yüzden, biri onu çevrimiçi tuttuğu sürece, fark edilmeden değiştirilemez.",
      },
      {
        heading: "Toplam ne ödersiniz?",
        text: "Fiyata ağ ücretini ekleyin. Sonra satmak isteyebileceğiniz günü düşünerek ücrete ve telif payına bakın. NFT maliyet hesaplayıcımız bunu sizin için yapar.",
      },
      {
        heading: "Ne vaat ediliyor, bugün ne var?",
        text: "Şu anda aldığınızı planlanandan ayırın. Yol haritası bir plandır. Bu ePassport için de geçerlidir: mint ve damgalar, yol haritamızda henüz açılmamış aşamalardır. Bugün var olan için ve yalnızca kaybetmeyi göze alabileceğiniz parayla alın.",
        link: {
          path: "/nft-checklist",
          text: "Bu kontrolleri ücretsiz liste olarak yazdırın veya indirin",
        },
      },
    ],
  },
  {
    slug: "collect-digital-travel-stamps",
    title: "Dijital gezi damgaları nasıl toplanır?",
    answer:
      "Bugün hatıra damgalı bir gezi defteri, bir harita veya her gezi için bir fotoğraf ve bir satır yazı tutabilirsiniz. ePassport'ta damgalar, yol haritamızda daha sonraki bir aşamadır. Henüz açılmadı ve bir tarihi yok.",
    description:
      "Kâğıt pasaport damgaları azalıyor. Gezilerinizin kaydını tutmanın yollarını ve ePassport'un ne eklemeyi planladığını görün.",
    published: "2026-12-26",
    design: 11,
    sections: [
      {
        heading: "Damga neden özleniyor?",
        text: "Pasaporttaki damga, orada bulunduğunuzun küçük bir kanıtıdır. Giderek daha çok sınırda damganın yerini dijital kayıt alıyor, sayfa boş kalıyor. Anı kalır ama gösterecek bir şey yoktur.",
      },
      {
        heading: "Bugün ne yapabilirsiniz?",
        text: "Kâğıt bir gezi defteri tutabilir, hatıra damgası bulunan müzelerde, istasyonlarda ve ziyaretçi merkezlerinde damga isteyebilirsiniz. Gerçek pasaportunuza asla hatıra damgası basmayın, çünkü bu onu geçersiz kılabilir. Yerleri bir haritada işaretleyebilir veya her gezi için bir fotoğraf ve bir satır yazı saklayabilirsiniz.",
      },
      {
        heading: "Dijital damga ne ekler?",
        text: "Blokzincirdeki dijital bir koleksiyon parçasının, herkesin kontrol edebileceği bir tarihi ve sahibi vardır ve tek bir uygulamaya bağlı değildir. Resmi makamlara gezdiğinizi kanıtlamaz, vizenin veya giriş kaydının yerini tutmaz.",
      },
      {
        heading: "ePassport ne planlıyor?",
        text: "Damgalar, yol haritamızda daha sonraki bir aşamadır. Fikir şu: Pasaport sahipleri ePassport'larında farklı ülkelerden damga toplayabilecek ve deneyimlerini başkalarıyla paylaşabilecek. Önce mint aşaması gelir. İkisi de henüz açılmadı ve bir tarihimiz yok.",
      },
      {
        heading: "Gizliliğinizi düşünün",
        text: "Herkese açık bir blokzincirdeki her şeyi, daha sonra da olsa, herkes görebilir. Bulunduğunuz yeri henüz oradayken paylaşmayın. Yabancıların gezilerinizi izlemesini istemiyorsanız adınızla bağlantılı olmayan bir cüzdan kullanın.",
      },
    ],
  },
];
