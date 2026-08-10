import type { Facility } from "@/data/mock";
import type { Lang } from "@/i18n";

/** Localized facility name — Devanagari names are used for Marathi and Hindi. */
export function facilityName(f: Facility, lang: Lang) {
  if ((lang === "mr" || lang === "hi") && f.nameMr) return f.nameMr;
  return f.name;
}
