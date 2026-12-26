import type { GetStaticPaths, GetStaticProps } from "next";
import type { Resource } from "./resources.ts";

/** Lets a [slug] page build one page for each guide. */
export const guidePaths =
  (guides: Resource[]): GetStaticPaths =>
  () => ({
    paths: guides.map(({ slug }) => ({ params: { slug } })),
    fallback: false,
  });

export const guideProps =
  (guides: Resource[]): GetStaticProps<{ guide: Resource }> =>
  ({ params }) => {
    const guide = guides.find(({ slug }) => slug === params?.slug);
    return guide ? { props: { guide } } : { notFound: true };
  };
