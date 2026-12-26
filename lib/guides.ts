import { helpQuestions } from "./help.ts";
import { howTo } from "./howTo.ts";
import type { Language } from "./language.ts";
import { resources } from "./resources.ts";
import { helpQuestions as turkishHelp } from "./tr/help.ts";
import { howTo as turkishHowTo } from "./tr/howTo.ts";
import { resources as turkishResources } from "./tr/resources.ts";

export const sections = ["resources", "how-to"] as const;
export type Section = (typeof sections)[number];

export const guides = {
  en: { resources, "how-to": howTo },
  tr: { resources: turkishResources, "how-to": turkishHowTo },
};

export const help: Record<Language, typeof helpQuestions> = {
  en: helpQuestions,
  tr: turkishHelp,
};
