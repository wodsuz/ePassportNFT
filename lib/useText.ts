import { useRouter } from "next/router";
import { localPath, pathLanguage } from "./language";
import { turkish, type Text } from "./tr/texts";

/** Texts and links in the language of the page that is open. */
export const useText = () => {
  // The pattern of the page and not the address: on the error page the address
  // is only known in the browser.
  const language = pathLanguage(useRouter().pathname);

  /** Translates an English text and fills in its {values}. */
  const t = (text: Text, values: Record<string, string | number> = {}) =>
    (language === "tr" ? turkish[text] : text).replace(/\{(\w+)\}/g, (_, name) =>
      String(values[name])
    );

  const link = (path: string) => localPath(path, language);

  return { language, t, link };
};
