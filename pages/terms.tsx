import Link from "next/link";
import { Header, Page } from "../components";

export default function TermsPage() {
  return (
    <>
      <Header
        title="Terms of use | ePassport NFT"
        content="The terms that apply when you use the ePassport NFT website."
        path="/terms"
      />
      <Page title="Terms of use" path="/terms">
        <p>
          These terms apply when you use this website. If you do not agree with
          them, please do not use it.
        </p>
        <h2>What this website is</h2>
        <p>
          This website gives information about ePassport, a collection of
          digital passports in the form of NFTs. An ePassport is a collectible.
          It is not a travel document and does not prove your identity.
        </p>
        <h2>Plans can change</h2>
        <p>
          The roadmap describes what we plan to do. It is not a promise that a
          feature, reward or partnership will arrive, or will arrive at a
          certain time.
        </p>
        <h2>No financial advice</h2>
        <p>
          Nothing on this website is financial, legal or tax advice. The value
          of an NFT can fall, also to nothing. Decide for yourself and do not
          spend more than you can afford to lose.
        </p>
        <h2>Your wallet and your transactions</h2>
        <p>
          You are responsible for your own wallet, its recovery phrase and every
          transaction you confirm. Transactions on a blockchain cannot be
          reversed, and we cannot recover lost tokens or access.
        </p>
        <h2>Other services</h2>
        <p>
          We link to services of others, such as OpenSea, Discord and X. Their
          own terms apply there, and we are not responsible for them.
        </p>
        <h2>Our content</h2>
        <p>
          The project and its content may not be reproduced or used without the
          express written permission of the owner.
        </p>
        <h2>Availability and liability</h2>
        <p>
          We do our best to keep this website correct and available, but we
          cannot guarantee it. As far as the law allows, we are not liable for
          damage that comes from using it. Rights the law gives you as a
          consumer stay as they are.
        </p>
        <h2>Changes and questions</h2>
        <p>
          We can change these terms. The version on this page is the one that
          applies. Questions? See our <Link href="/contact">contact page</Link>.
          How we handle data is on the <Link href="/privacy">privacy page</Link>
          .
        </p>
      </Page>
    </>
  );
}
