import Link from "next/link";
import { Header, Page, StructuredData } from "../components";
import { helpQuestions } from "../lib/help";
import { helpData } from "../lib/structuredData";

export default function HelpPage() {
  return (
    <>
      <Header
        title="Help | ePassport NFT"
        content="Answers to the first questions about ePassport: minting, costs, wallets, selling and stamps."
        path="/help"
      />
      <StructuredData data={helpData(helpQuestions)} />
      <Page title="Help" path="/help">
        {helpQuestions.map(({ question, answer }) => (
          <div key={question}>
            <h2>{question}</h2>
            <p>{answer}</p>
          </div>
        ))}
        <h2>Is your question not here?</h2>
        <p>
          See how to reach us on the <Link href="/contact">contact page</Link>,
          or read more in our <Link href="/resources">resources</Link>.
        </p>
      </Page>
    </>
  );
}
