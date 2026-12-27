import Link from "next/link";
import { Header, Page, Prices } from "../components";
import { useText } from "../lib/useText";

export default function PricingPage() {
  const { t, link } = useText();
  return (
    <>
      <Header
        title={t("Prices | ePassport NFT")}
        content={t(
          "What ePassport costs: the guides, the tools and our Discord are free. The passports have no price yet, because minting is not open."
        )}
        path="/pricing"
      />
      <Page
        title={t("Prices")}
        path="/pricing"
        answer={t(
          "Everything you can use at ePassport today is free. The passports themselves have no price yet, because minting is not open. Prices will be in ether (ETH), and the Ethereum network fee comes on top."
        )}
      >
        <Prices />
        <h2>{t("The amounts on the home page")}</h2>
        <p>
          {t(
            "The amounts next to the designs in our showcase are not an offer. Nothing is for sale yet, so do not pay anyone who offers you an ePassport today."
          )}
        </p>
        <h2>{t("What you will pay on top")}</h2>
        <p>
          {t(
            "The network fee goes to the Ethereum network and changes all the time. Your wallet shows the full amount before you confirm, and that is the amount you pay."
          )}
        </p>
        <p>
          <Link href={link("/nft-cost-calculator")}>
            {t("Work it out with our NFT cost calculator")}
          </Link>
        </p>
      </Page>
    </>
  );
}
