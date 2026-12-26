import { Html, Head, Main, NextScript } from "next/document";
import { plausibleDomain } from "../lib/analytics";

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export default function Document() {
  return (
    <Html lang="en" data-scroll-behavior="smooth">
      <Head>
        <meta charSet="utf-8" />
        {googleSiteVerification && (
          <meta
            name="google-site-verification"
            content={googleSiteVerification}
          />
        )}
        <script
          defer
          src="https://ai-project-manager.ongun-demirag.workers.dev/t.js"
          data-project="26318a1c-5dbe-4f0a-9360-f7576f99750f"
        />
        {plausibleDomain && (
          <script
            defer
            src="https://plausible.io/js/script.js"
            data-domain={plausibleDomain}
          />
        )}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
