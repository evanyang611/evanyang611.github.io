// GitHub Pages serves static files. Keep old shared URLs usable without publishing a second content page.
import { mkdir, writeFile } from "node:fs/promises";
import { LOCALE_PATHS } from "../src/i18n/config.ts";

const entries = [
  ["zh-Hans", "/", "/"],
  ...Object.entries(LOCALE_PATHS).map(([locale, path]) => [locale, path, path]),
  ["zh-Hans", "/zh-CN/", LOCALE_PATHS["zh-Hans"]],
  ["zh-Hant", "/zh-TW/", LOCALE_PATHS["zh-Hant"]],
];
for (const [locale, prefix, home] of entries) {
  const slugs = ["ai-agent/", "aigc/"];
  if (prefix === "/") slugs.push("portfolio/");
  if (prefix !== home) slugs.push("");
  for (const slug of slugs) {
    const dirUrl = new URL(`../out${prefix}${slug}`, import.meta.url);
    const anchor = slug === "ai-agent/" ? "#work" : "";
    const target = home + anchor;
    const title = { "zh-Hans": "前往作品集", "zh-Hant": "前往作品集", en: "Open portfolio", ja: "ポートフォリオへ" }[locale];
    const script = `
      const url = new URL(location.href);
      url.pathname = ${JSON.stringify(home)};
      if (url.pathname !== "/") url.searchParams.delete("lang");
      if (url.hash === "#work-developers") url.hash = "#work-builders";
      if (!/^#(?:work-(?:builders|acgers|investors)|work|about|contact|ai-agent|logicduo|forearena|qimiao|genchi)$/.test(url.hash)) {
        url.hash = ${JSON.stringify(anchor)};
      }
      location.replace(url.href);`;
    await mkdir(dirUrl, {recursive:true});
    await writeFile(new URL("index.html",dirUrl), `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><title>Evan Yang</title><meta name="description" content="Evan Yang"><meta name="robots" content="noindex"><link rel="canonical" href="https://evanyang611.github.io${home}"><script>${script}</script><meta http-equiv="refresh" content="0;url=${target}"></head><body><a href="${target}">${title}</a></body></html>\n`);
  }
}
