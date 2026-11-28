import { useLinkLang } from "@/site/locale";
import en from "./en";
import fr from "./fr";
import type { PagesCopy } from "./types";

/** Service/area page copy in the page's language (French on /fr URLs, English otherwise). */
export const usePagesCopy = (): PagesCopy => (useLinkLang() === "fr" ? fr : en);
