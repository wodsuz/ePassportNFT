import { Guide } from "../../components";
import { guidePaths, guideProps } from "../../lib/guidePages";
import { resources, type Resource } from "../../lib/resources";

export const getStaticPaths = guidePaths(resources);
export const getStaticProps = guideProps(resources);

export default function ResourcePage({ guide }: { guide: Resource }) {
  return <Guide guide={guide} section="resources" />;
}
