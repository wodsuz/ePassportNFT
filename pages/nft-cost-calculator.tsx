import Link from "next/link";
import { CostCalculator, Header, Page, Share } from "../components";
import { useText } from "../lib/useText";

export default function CostCalculatorPage() {
  const { t, link } = useText();
  return (
    <>
      <Header
        title={t("NFT cost calculator | ePassport NFT")}
        content={t(
          "Free NFT cost calculator: add the gas fee to the price and see the lowest sale price at which you do not lose ether. No account needed."
        )}
        path="/nft-cost-calculator"
      />
      <Page
        title={t("NFT cost calculator")}
        path="/nft-cost-calculator"
        answer={t(
          "An NFT costs its price plus the network fee. To get your ether back, divide that total by the part of the sale price you keep after the fees. With 7.5% in fees, you must sell for about 8.1% more than your total cost."
        )}
      >
        <p>
          {t(
            "See what an NFT on Ethereum costs you in total, and for how much you have to sell it to get your ether back. The numbers below are only an example, so replace them with your own. Nothing you type is sent or saved."
          )}
        </p>
        <CostCalculator />
        <h2>{t("How it is worked out")}</h2>
        <p>
          {t(
            "The network fee is the gas units times the gas price. One gwei is a billionth of an ether. The total is the price plus that fee. For the lowest sale price, the total is divided by the part of the sale that you keep after the marketplace fee and the royalty."
          )}
        </p>
        <h2>{t("What is not included")}</h2>
        <p>
          {t(
            "The first time you list an NFT, there can be an extra network fee to give the marketplace permission. Taxes and the cost of buying ether are not included either. The value of ether can change between buying and selling, so you can still lose money in your own currency."
          )}
        </p>
        <Share text={t("NFT cost calculator")} />
        <p>
          <Link href={link("/resources/what-does-an-nft-cost")}>
            {t("Read more about what an NFT costs")}
          </Link>
        </p>
      </Page>
    </>
  );
}
