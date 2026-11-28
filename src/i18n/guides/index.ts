import { useLinkLang } from "@/site/locale";
import type { Lang } from "@/site/pages";
import de from "./de";
import en from "./en";
import fr from "./fr";
import nl from "./nl";
import type { GuidesCopy } from "./types";

const COPY: Record<Lang, GuidesCopy> = { en, fr, de, nl };

/** Guide copy in the page's language. */
export const useGuidesCopy = (): GuidesCopy => COPY[useLinkLang()];
