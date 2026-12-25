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
      <Page title="Resources">
        {resources.map(({ slug, title, description }) => (
          <div key={slug}>
            <h2>
              <Link href={`/resources/${slug}`}>{title}</Link>
            </h2>
            <p>{description}</p>
          </div>
        ))}
      </Page>
    </>
  );
}
