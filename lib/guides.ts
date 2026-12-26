import { glossary } from "./glossary.ts";
import { helpQuestions } from "./help.ts";
import { howTo } from "./howTo.ts";
import type { Language } from "./language.ts";
import { resources } from "./resources.ts";
import { glossary as turkishGlossary } from "./tr/glossary.ts";
import { helpQuestions as turkishHelp } from "./tr/help.ts";
import { howTo as turkishHowTo } from "./tr/howTo.ts";
import { resources as turkishResources } from "./tr/resources.ts";

export const sections = ["resources", "how-to", "glossary"] as const;
export type Section = (typeof sections)[number];

export const guides = {
  en: { resources, "how-to": howTo, glossary },
  tr: {
    resources: turkishResources,
    "how-to": turkishHowTo,
    glossary: turkishGlossary,
  },
};

export const help: Record<Language, typeof helpQuestions> = {
  en: helpQuestions,
  tr: turkishHelp,
};
