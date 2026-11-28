import { useLinkLang } from "@/site/locale";
import type { Lang } from "@/site/pages";
import de from "./de";
import en from "./en";
import fr from "./fr";
import nl from "./nl";
import type { PagesCopy } from "./types";

const COPY: Record<Lang, PagesCopy> = { en, fr, de, nl };

/** Service/area page copy in the page's language (sv, da, no and ru visitors get English). */
export const usePagesCopy = (): PagesCopy => COPY[useLinkLang()];
