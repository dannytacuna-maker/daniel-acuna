"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Locale } from "@/lib/types";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "da-locale";

const subscribe = () => () => {};
const readLocale = (): Locale => {
  try {
    return localStorage.getItem(STORAGE_KEY) === "es" ? "es" : "en";
  } catch {
    return "en";
  }
};
const serverLocale = (): Locale => "en";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const initial = useSyncExternalStore(subscribe, readLocale, serverLocale);
  const [selection, select] = useState<Locale | null>(null);
  const locale = selection ?? initial;

  function setLocale(next: Locale) {
    select(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The language still changes when storage is disabled.
    }
  }

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
