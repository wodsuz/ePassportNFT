import React from "react";
import Link from "next/link";

import { Header } from "../Header";
import { Page } from "../Page";

/** Shown instead of a page that is missing or broken, with a way back. */
const ErrorPage = ({ title, text }: { title: string; text: string }) => {
  return (
    <>
      <Header
        title={`${title} | ePassport NFT`}
        content="This page of the ePassport NFT site cannot be shown. Go back to the home page or find help."
      />
      <Page title={title}>
        <p>{text}</p>
        <p>
          <Link href="/">Back to the home page</Link>
        </p>
        <p>
          Looking for an answer? See our <Link href="/help">help page</Link> or
          the <Link href="/contact">contact page</Link>.
        </p>
      </Page>
    </>
  );
};

export default ErrorPage;
