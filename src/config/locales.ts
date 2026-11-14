export const locales = ["en", "ha", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  ha: "Hausa",
  ar: "العربية",
};

export const localeDirections: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  ha: "ltr",
  ar: "rtl",
};

export const openGraphLocales: Record<Locale, string> = {
  en: "en_NG",
  ha: "ha_NG",
  ar: "ar_NG",
};

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && (locales as readonly string[]).includes(value);
}
