import React from "react";
import Link from "next/link";

import { needsChoice } from "../AdConsent";
import { Page } from "../Page";
import { googleAdsId } from "../../lib/ads";
import { plausibleDomain } from "../../lib/analytics";
import { chatEnabled } from "../../lib/chat";
import { askAgain } from "../../lib/consent";
import { winner } from "../../lib/experiment";
import {
  newsletterEnabled,
  newsletterUnsubscribeUrl,
} from "../../lib/newsletter";

/** The Turkish version is in TurkishPrivacy.tsx. Change both together. */
const Privacy = () => {
  return (
    <Page title="Privacy" path="/privacy">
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
      {plausibleDomain && !winner && (
        <p>
          We compare two versions of the buttons at the top of the home page.
          Chance decides which one you see, and we count how often each version
          leads to our Discord. If you declined our question about this, you do
          not take part. Your version is only saved in your own browser if you
          allow it.
        </p>
      )}
      {googleAdsId && (
        <p>
          If you allow it, this site loads Google Ads, which sets cookies and
          tells us which ads led to a click on our Discord invite. Nothing is
          loaded from Google Ads before you allow it.
        </p>
      )}
      {newsletterEnabled && (
        <p>
          If you sign up for our news, your email address and the campaign that
          brought you here are sent to our email service, only to send you that
          news. The text you agreed to, the page you were on and its language
          are sent too, so that we can show what you agreed to. You can{" "}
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
      {chatEnabled && (
        <p>
          The live chat is a service of Crisp, loaded from client.crisp.chat.
          Nothing of it is loaded before you open the chat. After that, Crisp
          sets a cookie so that your conversation can go on later, and receives
          your messages, your IP address and the page you are on. Never write
          the recovery phrase of your wallet in the chat.
        </p>
      )}
      <p>
        If you switch between the light and dark theme, your choice is saved in
        your own browser so the site can remember it. The same goes for the
        invitation to our Discord that can appear on a guide: your browser
        remembers that you saw it, so that it does not come back.
      </p>
      <p>
        If you arrive through a link with campaign tags, for example from an ad
        or a post, those tags are kept while the page is open. So is the fact
        that you used one of the main buttons. They tell us which campaign led
        to a sign-up and do not contain your name or address. They are only
        saved in your own browser if you allow it.
      </p>
      <p>
        If you scan the code on a card, a flyer or a sticker of ours, we note
        that a code of that kind was used, without your name or address.
      </p>
      {needsChoice && (
        <p>
          <button type="button" onClick={askAgain}>
            Change my cookie choice
          </button>
        </p>
      )}
      <p>
        Your browser may send this site a short technical report when a page
        tries to load something our security rules do not list.
      </p>
      <p>
        We link to services of others, such as OpenSea, Discord and X. Once you
        are there, their own privacy rules apply.
      </p>
      <p>
        Questions about your data? See how to reach us on the{" "}
        <Link href="/contact">contact page</Link>. The rules for using this site
        are in the <Link href="/terms">terms of use</Link>, and the{" "}
        <Link href="/help">help page</Link> answers the first questions about
        ePassport.
      </p>
    </Page>
  );
};

export default Privacy;
