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
  ProductVideo,
  ScrollToTop,
  Stories,
  StructuredData,
} from "../components";
import { homeData } from "../lib/structuredData";
import { useText } from "../lib/useText";

export default function Homepage() {
  const { t } = useText();
  const pageDescription = t(
    "ePassport is a collection of digital passports as NFTs on Ethereum. See the designs, the roadmap, the team and answers to common questions."
  );

  return (
    <div>
      <Layout
        title={t("ePassport NFT | Collect,Travel,Earn! ")}
        content={pageDescription}
        path="/"
      >
        <StructuredData data={homeData} />
        <Navigation />
        <Home />
        <About />
        <ProductVideo />
        <Roadmap />
        <Showcase />
        <Stories />
        <Team />
        <Faq />
        <Contact />
        <ScrollToTop />
      </Layout>
    </div>
  );
}
