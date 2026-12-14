import type { Metadata } from "next";
import { LOCALE_PATHS, type Locale } from "./config";
import { MESSAGES } from "./messages";

export function portfolioMetadata(locale: Locale, pagePath = LOCALE_PATHS[locale]): Metadata {
  const copy = MESSAGES[locale];
  return {
    metadataBase: new URL("https://evanyang611.github.io"),
    title: copy.metadata.title,
    description: copy.metadata.description,
    alternates: {
      canonical: pagePath,
      languages: { ...LOCALE_PATHS, "x-default": "/" },
    },
    icons: { icon: { url: "/brand/favicon.png", type: "image/png", sizes: "96x96" } },
    openGraph: {
      title: copy.metadata.title, description: copy.metadata.description,
      url: pagePath,
      type: "website",
    },
  };
}
