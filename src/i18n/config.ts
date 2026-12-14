export const LOCALES = ["zh-Hans", "zh-Hant", "en", "ja"] as const;
export type Locale = (typeof LOCALES)[number];
export const LANGUAGE_NAMES: Record<Locale, string> = {
  "zh-Hans": "简体中文", "zh-Hant": "繁體中文", en: "English", ja: "日本語",
};
export const LOCALE_PATHS: Record<Locale, string> = {
  "zh-Hans": "/zh-Hans/", "zh-Hant": "/zh-Hant/", en: "/en/", ja: "/ja/",
};
export const LANGUAGE_STORAGE_KEY = "personal-portfolio-language";
export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && LOCALES.includes(value as Locale);
}

function matchLanguage(language: unknown): Locale | undefined {
  if (typeof language !== "string") return;
  const [base, ...subtags] = language.trim().toLowerCase().split("-");
  if (base === "en" || base === "ja") return base;
  if (base !== "zh") return;
  // An explicit script takes priority over a region (e.g. zh-Hans-TW).
  if (subtags.includes("hant")) return "zh-Hant";
  if (subtags.includes("hans")) return "zh-Hans";
  return subtags.some(tag => ["tw", "hk", "mo"].includes(tag)) ? "zh-Hant" : "zh-Hans";
}

export function browserLocale(languages: readonly string[]): Locale {
  for (const language of languages) {
    const match = matchLanguage(language);
    if (match) return match;
  }
  return "zh-Hans";
}

export function preferredLocale(query: unknown, saved: unknown, languages: readonly string[]): Locale {
  return matchLanguage(query) ?? matchLanguage(saved) ?? browserLocale(languages);
}

export function localizedUrl(href: string, locale: Locale): URL {
  const url = new URL(href);
  url.pathname = LOCALE_PATHS[locale];
  url.searchParams.delete("lang");
  return url;
}
