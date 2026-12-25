import React from "react";
import Head from "next/head";

/** Schema.org description of a page, for search engines. */
const StructuredData = ({ data }: { data: object }) => {
  // "<" is escaped so that no text can end the script element.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <Head>
      <script
        key="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: json }}
      />
    </Head>
  );
};

export default StructuredData;
