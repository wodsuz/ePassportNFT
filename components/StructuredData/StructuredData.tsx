import React from "react";
import Head from "next/head";

/**
 * Schema.org description of a page, for search engines. A page can have more
 * than one, each with its own name.
 */
const StructuredData = ({
  data,
  name = "structured-data",
}: {
  data: object;
  name?: string;
}) => {
  // "<" is escaped so that no text can end the script element.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <Head>
      <script
        key={name}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: json }}
      />
    </Head>
  );
};

export default StructuredData;
