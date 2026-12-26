import {
  Html,
  Head,
  Main,
  NextScript,
  type DocumentProps,
} from "next/document";
import { plausibleDomain } from "../lib/analytics";
import { pathLanguage } from "../lib/language";

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export default function Document({ __NEXT_DATA__ }: DocumentProps) {
  return (
    <Html lang={pathLanguage(__NEXT_DATA__.page)} data-scroll-behavior="smooth">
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
          <>
            {/* Keeps events that happen before the script below has loaded. */}
            <script
              dangerouslySetInnerHTML={{
                __html:
                  "window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}",
              }}
            />
            <script
              defer
              src="https://plausible.io/js/script.js"
              data-domain={plausibleDomain}
            />
          </>
        )}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
