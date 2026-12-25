import type { Resource } from "./resources.ts";
import { absoluteUrl, discordUrl, siteName, twitterUrl } from "./site.ts";

const organization = {
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: siteName,
  url: absoluteUrl("/"),
  sameAs: [twitterUrl, discordUrl],
};

export const homeData = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    {
      "@type": "WebSite",
      name: siteName,
      url: absoluteUrl("/"),
      publisher: { "@id": organization["@id"] },
    },
  ],
};

export const helpData = (
  questions: { question: string; answer: string }[]
) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

export const resourceData = ({ slug, title, description }: Resource) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  url: absoluteUrl(`/resources/${slug}`),
  image: absoluteUrl("/assets/hpGif.gif"),
  author: organization,
  publisher: organization,
});
