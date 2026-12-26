import { guidePaths, guideProps } from "../../../lib/guidePages";
import { glossary } from "../../../lib/tr/glossary";

export { default } from "../../glossary/[slug]";

export const getStaticPaths = guidePaths(glossary);
export const getStaticProps = guideProps(glossary);
