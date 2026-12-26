import Link from "next/link";
import { GuideList, Header, Page } from "../../components";
import { useText } from "../../lib/useText";

export default function HowToListPage() {
  const { language, t, link } = useText();
  return (
    <>
      <Header
        title={t("How to | ePassport NFT")}
        content={t(
          "Step by step: give an NFT as a gift, sell one, find one in your wallet, check one before you buy, and collect travel stamps."
        )}
        path="/how-to"
      />
      <Page
        title={t("How to")}
        path="/how-to"
        answer={t(
          "To send or sell an NFT you need the wallet that holds it and some ether for the network fee. A confirmed transaction cannot be reversed, so check the address and the amount first."
        )}
      >
        <p>
          {t(
            "Do you want to do something with an NFT, or with the memories of your trips? Choose what you want to do. Each page gives the steps, the costs and the mistakes to avoid."
          )}
        </p>
        <GuideList section="how-to" />
        <h2>{t("New to all of this?")}</h2>
        {language === "tr" ? (
          <p>
            Temel konularla <Link href={link("/resources")}>kaynaklar</Link>{" "}
            sayfamızda başlayın.
          </p>
        ) : (
          <p>
            Start with the basics in our{" "}
            <Link href={link("/resources")}>resources</Link>.
          </p>
        )}
      </Page>
    </>
  );
}
