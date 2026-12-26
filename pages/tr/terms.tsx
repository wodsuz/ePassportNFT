import Link from "next/link";
import { Header, Page } from "../../components";

/** Turkish version of pages/terms.tsx. */
export default function TurkishTermsPage() {
  return (
    <>
      <Header
        title="Kullanım koşulları | ePassport NFT"
        content="ePassport NFT web sitesini kullandığınızda geçerli olan koşullar."
        path="/terms"
      />
      <Page title="Kullanım koşulları" path="/terms">
        <p>
          Bu web sitesini kullandığınızda bu koşullar geçerlidir. Kabul
          etmiyorsanız lütfen siteyi kullanmayın.
        </p>
        <h2>Bu web sitesi nedir?</h2>
        <p>
          Bu web sitesi, NFT biçimindeki dijital pasaportlardan oluşan ePassport
          koleksiyonu hakkında bilgi verir. ePassport bir koleksiyon parçasıdır.
          Seyahat belgesi değildir ve kimliğinizi kanıtlamaz.
        </p>
        <h2>Planlar değişebilir</h2>
        <p>
          Yol haritası ne yapmayı planladığımızı anlatır. Bir özelliğin, ödülün
          veya ortaklığın geleceğine ya da belirli bir zamanda geleceğine dair
          bir söz değildir.
        </p>
        <h2>Finansal tavsiye değildir</h2>
        <p>
          Bu web sitesindeki hiçbir şey finansal, hukuki veya vergiyle ilgili
          tavsiye değildir. Bir NFT&apos;nin değeri düşebilir, sıfıra da
          inebilir. Kararınızı kendiniz verin ve kaybetmeyi göze
          alabileceğinizden fazlasını harcamayın.
        </p>
        <h2>Cüzdanınız ve işlemleriniz</h2>
        <p>
          Kendi cüzdanınızdan, kurtarma ifadesinden ve onayladığınız her
          işlemden siz sorumlusunuz. Blokzincirdeki işlemler geri alınamaz;
          kaybolan token&apos;ları veya erişimi geri getiremeyiz.
        </p>
        <h2>Diğer hizmetler</h2>
        <p>
          OpenSea, Discord ve X gibi başkalarının hizmetlerine bağlantı
          veriyoruz. Orada onların kendi koşulları geçerlidir ve onlardan biz
          sorumlu değiliz.
        </p>
        <h2>İçeriğimiz</h2>
        <p>
          Proje ve içeriği, sahibinin açık yazılı izni olmadan çoğaltılamaz veya
          kullanılamaz.
        </p>
        <h2>Erişilebilirlik ve sorumluluk</h2>
        <p>
          Bu web sitesini doğru ve erişilebilir tutmak için elimizden geleni
          yaparız ama bunu garanti edemeyiz. Yasaların izin verdiği ölçüde,
          sitenin kullanımından doğan zararlardan sorumlu değiliz. Yasaların
          size tüketici olarak tanıdığı haklar aynen geçerlidir.
        </p>
        <h2>Değişiklikler ve sorular</h2>
        <p>
          Bu koşulları değiştirebiliriz. Geçerli olan, bu sayfadaki sürümdür.
          Sorunuz mu var? <Link href="/tr/contact">İletişim sayfamıza</Link>{" "}
          bakın. Verileri nasıl kullandığımız{" "}
          <Link href="/tr/privacy">gizlilik sayfasında</Link>.
        </p>
      </Page>
    </>
  );
}
