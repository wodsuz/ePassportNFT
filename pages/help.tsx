import Link from "next/link";
import { Header, Page, StructuredData } from "../components";
import { help } from "../lib/guides";
import { helpData } from "../lib/structuredData";
import { useText } from "../lib/useText";

export default function HelpPage() {
  const { language, t, link } = useText();
  const questions = help[language];
  return (
    <>
      <Header
        title={t("Help | ePassport NFT")}
        content={t(
          "Answers to the first questions about ePassport: minting, costs, wallets, selling and stamps."
        )}
        path="/help"
      />
      <StructuredData data={helpData(questions)} />
      <Page
        title={t("Help")}
        path="/help"
        answer={t(
          "ePassport is a collection of digital passports as NFTs on Ethereum. You cannot mint one yet. To own one later, you need an Ethereum wallet with enough ether for the price and the network fee."
        )}
      >
        {questions.map(({ question, answer }) => (
          <div key={question}>
            <h2>{question}</h2>
            <p>{answer}</p>
          </div>
        ))}
        <h2>{t("Is your question not here?")}</h2>
        {language === "tr" ? (
          <p>
            Bize nasıl ulaşacağınızı{" "}
            <Link href={link("/contact")}>iletişim sayfasında</Link> görün veya{" "}
            <Link href={link("/resources")}>kaynaklarımızda</Link> daha
            fazlasını okuyun.
          </p>
        ) : (
          <p>
            See how to reach us on the{" "}
            <Link href={link("/contact")}>contact page</Link>, or read more in
            our <Link href={link("/resources")}>resources</Link>.
          </p>
        )}
      </Page>
    </>
  );
}
