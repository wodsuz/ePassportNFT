import Link from "next/link";
import { Header, Page } from "../components";
import { trackJoinDiscord } from "../lib/analytics";
import { discordUrl, twitterUrl } from "../lib/site";

export default function ContactPage() {
  return (
    <>
      <Header
        title="Contact | ePassport NFT"
        content="How to reach the ePassport NFT team with a question or a problem."
        path="/contact"
      />
      <Page title="Contact">
        <p>
          The quickest way to reach us is our{" "}
          <Link
            href={discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackJoinDiscord}
          >
            Discord server
          </Link>
          . Ask your question there and the team or another member can help.
        </p>
        <p>
          You can also write to us on X:{" "}
          <Link href={twitterUrl} target="_blank" rel="noopener noreferrer">
            @ePassport_nft
          </Link>
          .
        </p>
        <p>
          We will never ask for the recovery phrase or the private key of your
          wallet. Do not share them with anyone, also not with someone who says
          they work for ePassport.
        </p>
        <p>
          Many questions are already answered on our{" "}
          <Link href="/help">help page</Link>.
        </p>
      </Page>
    </>
  );
}
