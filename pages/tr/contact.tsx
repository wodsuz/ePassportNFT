import Link from "next/link";
import { Header, Page } from "../../components";
import { trackJoinDiscord } from "../../lib/analytics";
import { contactEmail } from "../../lib/company";
import { discordUrl, twitterUrl } from "../../lib/site";

/** Turkish version of pages/contact.tsx. */
export default function TurkishContactPage() {
  return (
    <>
      <Header
        title="İletişim | ePassport NFT"
        content="Bir sorunuz veya sorununuz olduğunda ePassport NFT ekibine nasıl ulaşırsınız?"
        path="/contact"
      />
      <Page title="İletişim" path="/contact">
        <p>
          Bize en hızlı{" "}
          <Link
            href={discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackJoinDiscord}
          >
            Discord sunucumuzdan
          </Link>{" "}
          ulaşırsınız. Sorunuzu orada sorun; ekip veya başka bir üye yardımcı
          olabilir.
        </p>
        <p>
          Bize X üzerinden de yazabilirsiniz:{" "}
          <Link href={twitterUrl} target="_blank" rel="noopener noreferrer">
            @ePassport_nft
          </Link>
          .
        </p>
        {contactEmail && (
          <p>
            E-postayı mı tercih edersiniz? Şu adrese yazın:{" "}
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>
        )}
        <h2>Bize ne yazmalısınız?</h2>
        <p>
          Ne yapmak istediğinizi ve bunun yerine ne olduğunu anlatın. Konu bir
          işlem veya sahip olduğunuz bir pasaportsa cüzdanınızın herkese açık
          adresini veya işlemin bağlantısını ekleyin. Bakmamız için bu
          yeterlidir.
        </p>
        <h2>Güvende kalın</h2>
        <p>
          Cüzdanınızın kurtarma ifadesini veya özel anahtarını asla istemeyiz.
          Bunları kimseyle paylaşmayın; ePassport için çalıştığını söyleyen
          biriyle de.
        </p>
        <p>
          Birçok sorunun yanıtı zaten{" "}
          <Link href="/tr/help">yardım sayfamızda</Link>.
        </p>
      </Page>
    </>
  );
}
