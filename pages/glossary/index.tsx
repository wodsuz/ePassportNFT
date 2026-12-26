import Link from "next/link";
import { GuideList, Header, Page } from "../../components";
import { completeGuidePath } from "../../lib/site";
import { useText } from "../../lib/useText";

export default function GlossaryListPage() {
  const { t, link } = useText();
  return (
    <>
      <Header
        title={t("NFT glossary | ePassport NFT")}
        content={t(
          "The words of the NFT world on short pages: gas fee, gwei, minting, wallet, recovery phrase, ERC-721, IPFS and more, in plain language."
        )}
        path="/glossary"
      />
      <Page
        title={t("Glossary")}
        path="/glossary"
        answer={t(
          "An NFT is a token that exists only once. It is made by minting, recorded on a blockchain and held in a wallet. The fee for each transaction is called gas."
        )}
      >
        <p>
          {t(
            "Every word below has its own short page with an explanation and what to watch out for."
          )}
        </p>
        <GuideList section="glossary" />
        <h2>{t("New to all of this?")}</h2>
        <p>
          <Link href={link(completeGuidePath)}>
            {t("Read the complete guide to NFT passports")}
          </Link>
        </p>
      </Page>
    </>
  );
}
