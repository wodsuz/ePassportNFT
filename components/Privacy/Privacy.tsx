import React from "react";

import { Page } from "../Page";
import { googleAdsId, saveAdChoice } from "../../lib/ads";
import { plausibleDomain } from "../../lib/analytics";
import {
  newsletterEnabled,
  newsletterUnsubscribeUrl,
} from "../../lib/newsletter";

const Privacy = () => {
  const askAgain = () => {
    saveAdChoice(null);
    window.location.reload();
  };

  return (
    <Page title="Privacy">
      <p>
        This site uses a visit counter to count page visits. The counter is
        loaded from ai-project-manager.ongun-demirag.workers.dev and sets no
        cookies.
      </p>
      {plausibleDomain && (
        <p>
          This site also uses Plausible Analytics, loaded from plausible.io, to
          count page visits, clicks on our Discord invite and OpenSea links,
          newsletter sign-ups and the first use of the main buttons. It sets no
          cookies.
        </p>
      )}
      {googleAdsId && (
        <>
          <p>
            If you allow it, this site loads Google Ads, which sets cookies and
            tells us which ads led to a click on our Discord invite. Nothing is
            loaded from Google Ads before you allow it.
          </p>
          <p>
            <button type="button" onClick={askAgain}>
              Change my choice about ad cookies
            </button>
          </p>
        </>
      )}
      {newsletterEnabled && (
        <p>
          If you sign up for our news, your email address and the campaign that
          brought you here are sent to our email service, only to send you that
          news. You can{" "}
          <a
            href={newsletterUnsubscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            unsubscribe
          </a>{" "}
          at any time.
        </p>
      )}
      <p>
        If you switch between the light and dark theme, your choice is saved in
        your own browser so the site can remember it.
      </p>
      <p>
        If you arrive through a link with campaign tags, for example from an ad
        or a post, those tags are saved in your own browser. So is the fact that
        you used one of the main buttons. They tell us which campaign led to a
        sign-up and do not contain your name or address.
      </p>
      <p>
        Your browser may send this site a short technical report when a page
        tries to load something our security rules do not list.
      </p>
    </Page>
  );
};

export default Privacy;
