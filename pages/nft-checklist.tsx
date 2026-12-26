import Link from "next/link";
import { Checklist, Header, Page, Share } from "../components";
import { completeGuidePath } from "../lib/site";
import { useText } from "../lib/useText";

export default function ChecklistPage() {
  const { t, link } = useText();
  return (
    <>
      <Header
        title={t("Free NFT checklist and cost log | ePassport NFT")}
        content={t(
          "Free NFT checklist to print or download, and a cost log for your spreadsheet. Check the seller, the contract and the fees before you buy."
        )}
        path="/nft-checklist"
      />
      <Page
        title={t("NFT checklist")}
        path="/nft-checklist"
        answer={t(
          "Before you buy an NFT, check the website, the contract address, the real sales, the total cost with fees and what you sign. This free list takes you through it in five steps."
        )}
      >
        <p>
          {t(
            "Tick the boxes here, print the list, or keep the file. The cost log opens in any spreadsheet and has a column for everything you want to look up later. No account or email address is needed, and nothing you tick is sent or saved."
          )}
        </p>
        <Checklist />
        <div data-screen-only>
          <Share text={t("NFT checklist")} />
          <p>
            <Link href={link("/nft-cost-calculator")}>
              {t("Work it out with our NFT cost calculator")}
            </Link>
          </p>
          <p>
            <Link href={link(completeGuidePath)}>
              {t("Read the complete guide to NFT passports")}
            </Link>
          </p>
        </div>
      </Page>
    </>
  );
}
