import assert from "node:assert/strict";
import test from "node:test";
import { LOCALES, browserLocale, localizedUrl, preferredLocale } from "../src/i18n/config.ts";

test("matches regional browser languages to the available translations", () => {
  for (const language of ["en", "en-US", "en-GB"]) assert.equal(browserLocale([language]), "en");
  for (const language of ["ja", "ja-JP"]) assert.equal(browserLocale([language]), "ja");
  for (const language of ["zh", "zh-CN", "zh-SG", "zh-Hans"]) assert.equal(browserLocale([language]), "zh-Hans");
  for (const language of ["zh-TW", "zh-HK", "zh-MO", "zh-Hant"]) assert.equal(browserLocale([language]), "zh-Hant");
});

test("honors browser preference order and explicit Chinese scripts", () => {
  assert.equal(browserLocale(["fr-FR", "ja-JP", "en-US"]), "ja");
  assert.equal(browserLocale(["en-US", "zh-CN"]), "en");
  assert.equal(browserLocale(["zh-Hans-TW"]), "zh-Hans");
  assert.equal(browserLocale(["zh-Hant-CN"]), "zh-Hant");
  assert.equal(browserLocale(["ZH-hAnT-hk"]), "zh-Hant");
});

test("defaults to Simplified Chinese when no supported preference exists", () => {
  assert.equal(browserLocale([]), "zh-Hans");
  assert.equal(browserLocale(["fr-FR", "de-DE"]), "zh-Hans");
  assert.equal(browserLocale([""]), "zh-Hans");
});

test("explicit query and saved manual choice take priority over the browser", () => {
  assert.equal(preferredLocale("zh-Hant", "zh-Hans", ["zh-CN"]), "zh-Hant");
  assert.equal(preferredLocale("zh-TW", "en", ["en-US"]), "zh-Hant");
  assert.equal(preferredLocale(null, "zh-Hans", ["en-US"]), "zh-Hans");
  assert.equal(preferredLocale(null, "zh-Hant", ["en-US"]), "zh-Hant");
  assert.equal(preferredLocale("ja", "en", ["zh-CN"]), "ja");
  assert.equal(preferredLocale("zh-CN", "ja", ["en-US"]), "zh-Hans");
  assert.equal(preferredLocale("zh", "en", ["zh-TW"]), "zh-Hans");
  assert.equal(preferredLocale(null, "zh-CN", ["en-US"]), "zh-Hans");
  assert.equal(preferredLocale(null, "zh-TW", ["ja-JP"]), "zh-Hant");
  assert.equal(preferredLocale("unknown", "unknown", ["en-US"]), "en");
  assert.equal(preferredLocale(null, null, ["fr-FR"]), "zh-Hans");
});

test("every locale has a directory and language changes retain the section and other parameters", () => {
  for (const locale of LOCALES) {
    const root = localizedUrl("https://example.com/?lang=zh-CN#about", locale);
    assert.equal(root.href, `https://example.com/${locale}/#about`);
    const fromPage = localizedUrl("https://example.com/en/?ref=cv#work-builders", locale);
    assert.equal(fromPage.href, `https://example.com/${locale}/?ref=cv#work-builders`);
  }
});
