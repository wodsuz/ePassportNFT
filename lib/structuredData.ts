import { pathLanguage, type Language } from "./language.ts";
import { picturePath } from "./pictureName.ts";
import type { Resource } from "./resources.ts";
import { absoluteUrl, discordUrl, siteName, twitterUrl } from "./site.ts";

const organization = {
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: siteName,
  url: absoluteUrl("/"),
  // The same words as on our profiles, see docs/marketing/ai_facts.md.
  description:
    "ePassport is a collection of digital passports as NFTs on Ethereum.",
  sameAs: [twitterUrl, discordUrl],
};

const websiteId = absoluteUrl("/#website");

export const homeData = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: siteName,
      url: absoluteUrl("/"),
      publisher: { "@id": organization["@id"] },
    },
  ],
};

/** Describes any page of the site. */
export const pageData = (
  title: string,
  description: string,
  path: string,
  language: Language
) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": absoluteUrl(path),
  name: title.trim(),
  description,
  url: absoluteUrl(path),
  inLanguage: language,
  isPartOf: {
    "@type": "WebSite",
    "@id": websiteId,
    name: siteName,
    url: absoluteUrl("/"),
  },
});

export type Crumb = { name: string; path: string };

export const breadcrumbData = (trail: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(({ name, path }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: absoluteUrl(path),
  })),
});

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

export const resourceData = (
  { title, answer, description, published }: Resource,
  path: string
) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  abstract: answer,
  datePublished: published,
  inLanguage: pathLanguage(path),
  url: absoluteUrl(path),
  image: absoluteUrl(picturePath(path)),
  author: organization,
  publisher: organization,
});
