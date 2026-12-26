import { Guide } from "../../components";
import { guidePaths, guideProps } from "../../lib/guidePages";
import { howTo } from "../../lib/howTo";
import type { Resource } from "../../lib/resources";

export const getStaticPaths = guidePaths(howTo);
export const getStaticProps = guideProps(howTo);

export default function HowToPage({ guide }: { guide: Resource }) {
  return <Guide guide={guide} section="how-to" />;
}
