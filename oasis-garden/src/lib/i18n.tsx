"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

/**
 * Prototype-only bilingual support. Each page keeps its own static
 * `{ en, es }` copy and picks the active one with `useLang()`.
 * Swap for react-i18next once the real build starts.
 */
export type Lang = "en" | "es";
export type Localized<T = string> = { en: T; es: T };

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Pick the active-language value from a `{ en, es }` object. */
  t: <T>(value: Localized<T>) => T;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "oasis-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    // `?lang=es` lets us share Spanish links (e.g. on printed QR codes)
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    const saved = fromUrl ?? window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "es") {
      queueMicrotask(() => setLangState(saved));
      if (fromUrl) window.localStorage.setItem(STORAGE_KEY, saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: (v) => v[lang] }),
    [lang, setLang],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
