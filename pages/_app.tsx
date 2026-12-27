import "../styles/global.scss";
import { useEffect } from "react";
import { ThemeProvider } from "next-themes";
import type { AppProps } from "next/app";

import { AdConsent } from "../components/AdConsent";
import { Chat } from "../components/Chat";
import { Offer } from "../components/Offer";
import { saveCampaign } from "../lib/campaign";
import { forgetSaved, readChoice } from "../lib/consent";
import { Outfit } from "next/font/google";
// If loading a variable font, you don't need to specify the font weight
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    // The page itself runs first and may already keep something for this visit.
    if (readChoice() !== "allowed") forgetSaved();
    saveCampaign(window.location.search);
  }, []);

  return (
    <ThemeProvider>
      <main className={outfit.className}>
        <Component {...pageProps} />
        <Chat />
        <AdConsent />
        <Offer />
      </main>
    </ThemeProvider>
  );
}
