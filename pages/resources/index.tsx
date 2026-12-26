import Link from "next/link";
import { Header, Page } from "../../components";
import { resources } from "../../lib/resources";

export default function ResourcesPage() {
  return (
    <>
      <Header
        title="Resources | ePassport NFT"
        content="Short guides about NFT passports: what they are, what they cost and how to keep them safe."
        path="/resources"
      />
      <Page title="Resources" path="/resources">
        <p>
          New to NFTs, or curious about what a digital passport is? These guides
          explain the basics in plain words, so you know what you get, what you
          pay and what to watch out for before you decide anything.
        </p>
        {resources.map(({ slug, title, description }) => (
          <div key={slug}>
            <h2>
              <Link href={`/resources/${slug}`}>{title}</Link>
            </h2>
            <p>{description}</p>
          </div>
        ))}
        <h2>Still have a question?</h2>
        <p>
          Short answers are on the <Link href="/help">help page</Link>. You can
          also ask us directly, see the{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </Page>
    </>
  );
}
