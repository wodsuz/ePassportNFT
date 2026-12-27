import Link from "next/link";
import { Header, Page, PressPictures } from "../../components";
import { contactEmail } from "../../lib/company";
import { discordUrl, founderUrl, siteUrl, twitterUrl } from "../../lib/site";

/** Turkish version of pages/press.tsx. */
export default function TurkishPressPage() {
  return (
    <>
      <Header
        title="Basın kiti | ePassport NFT"
        content="NFT biçimindeki dijital pasaport koleksiyonu ePassport hakkında yazan gazeteciler için bilgiler, görseller ve iletişim."
        path="/press"
      />
      <Page title="Basın kiti" path="/press">
        <h2>Kısaca</h2>
        <p>
          ePassport, NFT biçimindeki dijital pasaportlardan oluşan bir
          koleksiyondur. Her pasaport Ethereum blokzincirinde bir ERC-721
          token&apos;ıdır ve dosyaları IPFS üzerinde barındırılır. ePassport bir
          koleksiyon parçasıdır. Seyahat belgesi değildir ve kim olduğunuzu
          kanıtlamaz.
        </p>
        <h2>Bilgiler</h2>
        <ul>
          <li>Ad: ePassport, ePassport NFT olarak da yazılır</li>
          <li>Web sitesi: {siteUrl}/tr</li>
          <li>Blokzincir ve standart: Ethereum, ERC-721</li>
          <li>Aşama: mint yol haritasında, henüz açılmadı</li>
          <li>
            Yol haritası: açılış, ilk mint aşaması, ödüller ve ortaklıklar,
            farklı ülkelerden damgalar, ikinci mint aşaması
          </li>
          <li>
            Ekip: Ongun (kurucu ve Web3 geliştirici), Erdal ve Özgenç (kurucu
            ortaklar), Sinem (yönetici), Özge (sosyal medya yöneticisi) ve
            Meltem (tasarımcı)
          </li>
          <li>
            Kurucunun web sitesi:{" "}
            <a href={founderUrl} target="_blank" rel="noopener noreferrer">
              ongundemirag.com
            </a>
          </li>
        </ul>
        <h2>Ad ve logo</h2>
        <p>
          Logomuz, Outfit yazı tipiyle yazılmış <strong>ePassport</strong>{" "}
          adıdır: küçük e, büyük P, gerisi küçük harf ve tek kelime. Beyaz
          üzerinde koyu gri (#202020) veya koyu gri üzerinde beyaz kullanın.
        </p>
        <h2>Görseller</h2>
        <PressPictures />
        <p>
          Görsellerimiz koruma altındadır. Yayımlamadan önce lütfen bize sorun
          ve kaynak olarak ePassport&apos;u belirtin.
        </p>
        <h2>Gazeteciler için iletişim</h2>
        <p>
          {contactEmail && (
            <>
              E-posta: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.{" "}
            </>
          )}
          Bize{" "}
          <Link href={twitterUrl} target="_blank" rel="noopener noreferrer">
            X
          </Link>{" "}
          veya{" "}
          <Link href={discordUrl} target="_blank" rel="noopener noreferrer">
            Discord
          </Link>{" "}
          üzerinden yazın; kimin için yazdığınızı ve yazınızın ne zaman teslim
          edileceğini belirtin. Diğer yollar{" "}
          <Link href="/tr/contact">iletişim sayfasında</Link>.
        </p>
      </Page>
    </>
  );
}
