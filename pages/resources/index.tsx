import Link from "next/link";
import { GuideList, Header, Page } from "../../components";
import { useText } from "../../lib/useText";

export default function ResourcesPage() {
  const { language, t, link } = useText();
  return (
    <>
      <Header
        title={t("Resources | ePassport NFT")}
        content={t(
          "Short guides about NFT passports: what they are, what they cost and how to keep them safe."
        )}
        path="/resources"
      />
      <Page title={t("Resources")} path="/resources">
        <p>
          {t(
            "New to NFTs, or curious about what a digital passport is? These guides explain the basics in plain words, so you know what you get, what you pay and what to watch out for before you decide anything."
          )}
        </p>
        <GuideList section="resources" />
        <h2>{t("Still have a question?")}</h2>
        {language === "tr" ? (
          <p>
            Kısa yanıtlar <Link href={link("/help")}>yardım sayfasında</Link>.
            Bize doğrudan da sorabilirsiniz:{" "}
            <Link href={link("/contact")}>iletişim sayfası</Link>.
          </p>
        ) : (
          <p>
            Short answers are on the <Link href={link("/help")}>help page</Link>
            . You can also ask us directly, see the{" "}
            <Link href={link("/contact")}>contact page</Link>.
          </p>
        )}
      </Page>
    </>
  );
}
