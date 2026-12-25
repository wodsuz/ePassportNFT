import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { Header, Page, Share, StructuredData } from "../../components";
import { resources, type Resource } from "../../lib/resources";
import { resourceData } from "../../lib/structuredData";

export const getStaticPaths: GetStaticPaths = () => ({
  paths: resources.map(({ slug }) => ({ params: { slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ resource: Resource }> = ({
  params,
}) => {
  const resource = resources.find(({ slug }) => slug === params?.slug);
  return resource ? { props: { resource } } : { notFound: true };
};

export default function ResourcePage({ resource }: { resource: Resource }) {
  return (
    <>
      <Header
        title={`${resource.title} | ePassport NFT`}
        content={resource.description}
        path={`/resources/${resource.slug}`}
      />
      <StructuredData data={resourceData(resource)} />
      <Page title={resource.title}>
        {resource.sections.map(({ heading, text }) => (
          <div key={heading}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </div>
        ))}
        <Share text={resource.title} />
        <p>
          <Link href="/resources">More resources</Link>
        </p>
      </Page>
    </>
  );
}
