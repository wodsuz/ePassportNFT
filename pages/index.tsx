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
  Numbers,
  ProductVideo,
  ScrollToTop,
  Stories,
  StructuredData,
} from "../components";
import { guides } from "../lib/guides";
import { homeData } from "../lib/structuredData";
import { useText } from "../lib/useText";

type Counts = { guideCount: number; wordCount: number };

/** Counted while the site is built, so visitors do not download every guide. */
export const getStaticProps = (): { props: Counts } => ({
  props: {
    guideCount: guides.en.resources.length + guides.en["how-to"].length,
    wordCount: guides.en.glossary.length,
  },
});

export default function Homepage({ guideCount, wordCount }: Counts) {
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
        <Numbers guides={guideCount} words={wordCount} />
        <Stories />
        <Team />
        <Faq />
        <Contact />
        <ScrollToTop />
      </Layout>
    </div>
  );
}
