import { Guide } from "../../components";
import { glossary } from "../../lib/glossary";
import { guidePaths, guideProps } from "../../lib/guidePages";
import type { Resource } from "../../lib/resources";

export const getStaticPaths = guidePaths(glossary);
export const getStaticProps = guideProps(glossary);

export default function GlossaryPage({ guide }: { guide: Resource }) {
  return <Guide guide={guide} section="glossary" />;
}
