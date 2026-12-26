import React from "react";
import Link from "next/link";

import { guides, type Section } from "../../lib/guides";
import { useText } from "../../lib/useText";

/** Links to every guide in one part of the site. */
const GuideList = ({ section }: { section: Section }) => {
  const { language, link } = useText();
  return (
    <>
      {guides[language][section].map(({ slug, title, description }) => (
        <div key={slug}>
          <h2>
            <Link href={link(`/${section}/${slug}`)}>{title}</Link>
          </h2>
          <p>{description}</p>
        </div>
      ))}
    </>
  );
};

export default GuideList;
