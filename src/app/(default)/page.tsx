import { LanguageRedirect } from "@/components/portfolio/SiteChrome";
import { LANGUAGE_NAMES, LOCALES, LOCALE_PATHS } from "@/i18n/config";
import { portfolioMetadata } from "@/i18n/metadata";

export const metadata = portfolioMetadata("zh-Hans", "/");
export default function Home() {
  return <>
    <LanguageRedirect />
    <noscript>
      <nav>{LOCALES.map(locale =>
        <p key={locale}><a href={LOCALE_PATHS[locale]} lang={locale}>{LANGUAGE_NAMES[locale]}</a></p>
      )}</nav>
    </noscript>
  </>;
}
