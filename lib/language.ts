/** English pages have no prefix. Turkish pages have the same address after /tr. */
export const languages = ["en", "tr"] as const;
export type Language = (typeof languages)[number];

export const languageNames: Record<Language, string> = {
  en: "English",
  tr: "Türkçe",
};

export const locales: Record<Language, string> = { en: "en_US", tr: "tr_TR" };

export const pathLanguage = (path: string): Language =>
  /^\/tr(\/|$)/.test(path) ? "tr" : "en";

/** Address of an English page in the given language. */
export const localPath = (path: string, language: Language) => {
  if (language === "en") return path;
  return path === "/" ? `/${language}` : `/${language}${path}`;
};

/** Address of the English page that belongs to any page. */
export const englishPath = (path: string) => path.replace(/^\/tr(?=\/|$)/, "") || "/";
