import React, { createContext, useContext, useEffect, useState } from 'react';

export type AppLang = 'he' | 'en';

interface LanguageContextValue {
  lang: AppLang;
  isEn: boolean;
  setLang: (l: AppLang) => void;
  toggleLang: () => void;
  t: (he: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const LANG_STORAGE_KEY = 'ai_vault_lang_v1';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLang>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'en' ? 'en' : 'he';
    } catch {
      return 'he';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'en' ? 'ltr' : 'rtl';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const value: LanguageContextValue = {
    lang,
    isEn: lang === 'en',
    setLang: setLangState,
    toggleLang: () => setLangState((prev) => (prev === 'he' ? 'en' : 'he')),
    t: (he: string, en: string) => (lang === 'en' ? en : he),
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: 'he',
      isEn: false,
      setLang: () => {},
      toggleLang: () => {},
      t: (he: string) => he,
    };
  }
  return ctx;
}
