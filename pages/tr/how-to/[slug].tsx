import { guidePaths, guideProps } from "../../../lib/guidePages";
import { howTo } from "../../../lib/tr/howTo";

export { default } from "../../how-to/[slug]";

export const getStaticPaths = guidePaths(howTo);
export const getStaticProps = guideProps(howTo);
