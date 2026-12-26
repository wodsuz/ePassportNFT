import {
  Layout,
  Navigation,
  Home,
  About,
  Roadmap,
  Showcase,
  Team,
  Faq,
  Contact,
  ScrollToTop,
  StructuredData,
} from "../components";
import { homeData } from "../lib/structuredData";

export default function Homepage() {
  const pageDescription =
    "ePassport is a collection of digital passports as NFTs on Ethereum. See the designs, the roadmap, the team and answers to common questions.";

  return (
    <div>
      <Layout
        title="ePassport NFT | Collect,Travel,Earn! "
        content={pageDescription}
        path="/"
      >
        <StructuredData data={homeData} />
        <Navigation />
        <Home />
        <About />
        <Roadmap />
        <Showcase />
        <Team />
        <Faq />
        <Contact />
        <ScrollToTop />
      </Layout>
    </div>
  );
}
