import { guidePaths, guideProps } from "../../../lib/guidePages";
import { resources } from "../../../lib/tr/resources";

export { default } from "../../resources/[slug]";

export const getStaticPaths = guidePaths(resources);
export const getStaticProps = guideProps(resources);
