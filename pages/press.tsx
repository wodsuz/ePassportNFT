import Link from "next/link";
import { Header, Page, PressPictures } from "../components";
import { contactEmail } from "../lib/company";
import { discordUrl, founderUrl, siteUrl, twitterUrl } from "../lib/site";

/** The Turkish version is in pages/tr/press.tsx. Change both together. */
export default function PressPage() {
  return (
    <>
      <Header
        title="Press kit | ePassport NFT"
        content="Facts, pictures and a contact for journalists who write about ePassport, a collection of digital passports as NFTs."
        path="/press"
      />
      <Page title="Press kit" path="/press">
        <h2>In short</h2>
        <p>
          ePassport is a collection of digital passports in the form of NFTs.
          Each passport is an ERC-721 token on the Ethereum blockchain, and the
          files are hosted on IPFS. An ePassport is a collectible. It is not a
          travel document and does not prove who you are.
        </p>
        <h2>Facts</h2>
        <ul>
          <li>Name: ePassport, also written as ePassport NFT</li>
          <li>Website: {siteUrl}</li>
          <li>Blockchain and standard: Ethereum, ERC-721</li>
          <li>Stage: minting is on the roadmap and not open yet</li>
          <li>
            Roadmap: launch, first minting stage, rewards and partnerships,
            stamps from different countries, second minting stage
          </li>
          <li>
            Team: Ongun (founder and Web3 developer), Erdal and Özgenç
            (co-founders), Sinem (manager), Özge (social media manager) and
            Meltem (designer)
          </li>
          <li>
            Website of the founder:{" "}
            <a href={founderUrl} target="_blank" rel="noopener noreferrer">
              ongundemirag.com
            </a>
          </li>
        </ul>
        <h2>Name and logo</h2>
        <p>
          Our logo is the name <strong>ePassport</strong> in the typeface
          Outfit: a small e, a capital P and the rest small, written as one
          word. Use it in dark grey (#202020) on white, or in white on dark
          grey.
        </p>
        <h2>Pictures</h2>
        <PressPictures />
        <p>
          Our pictures are protected. Please ask us before you publish one, and
          name ePassport as the source.
        </p>
        <h2>Contact for journalists</h2>
        <p>
          {contactEmail && (
            <>
              Email: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.{" "}
            </>
          )}
          Write to us on{" "}
          <Link href={twitterUrl} target="_blank" rel="noopener noreferrer">
            X
          </Link>{" "}
          or on{" "}
          <Link href={discordUrl} target="_blank" rel="noopener noreferrer">
            Discord
          </Link>
          , and tell us for whom you write and when your article is due. Other
          ways are on the <Link href="/contact">contact page</Link>.
        </p>
      </Page>
    </>
  );
}
