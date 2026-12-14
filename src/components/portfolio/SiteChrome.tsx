"use client";

import { useEffect } from "react";
import { LANGUAGE_NAMES, LANGUAGE_STORAGE_KEY, LOCALES, isLocale, localizedUrl, preferredLocale, type Locale } from "@/i18n/config";
import styles from "./portfolio.module.css";

export function LanguageRedirect() {
  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get("lang");
    let saved: string | null = null;
    try { saved = localStorage.getItem(LANGUAGE_STORAGE_KEY); } catch { /* Storage is optional. */ }
    const next = preferredLocale(query, saved, navigator.languages?.length ? navigator.languages : [navigator.language]);
    window.location.replace(localizedUrl(window.location.href, next));
  }, []);
  return null;
}

export default function LanguageSelect({ locale, label }: { locale: Locale; label: string }) {
  return <label className={styles.language}>
    <span className={styles.visuallyHidden}>{label}</span>
    <select defaultValue={locale} onChange={event => {
      const next = event.target.value;
      if (!isLocale(next) || next === locale) return;
      try { localStorage.setItem(LANGUAGE_STORAGE_KEY, next); } catch { /* The URL still records the choice. */ }
      window.location.assign(localizedUrl(window.location.href, next));
    }}>
      {LOCALES.map(value => <option key={value} value={value} lang={value}>{LANGUAGE_NAMES[value]}</option>)}
    </select>
    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" /></svg>
  </label>;
}
