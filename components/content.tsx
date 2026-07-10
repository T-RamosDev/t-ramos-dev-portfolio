"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  isLanguage,
  languageOptions,
  translations,
  type Language,
} from "@/data/i18n";

const STORAGE_KEY = "tramos-language";

type ContentContextValue = {
  content: (typeof translations)[Language];
  language: Language;
  setLanguage: (language: Language) => void;
};

const ContentContext = createContext<ContentContextValue | null>(null);

function applyDocumentLanguage(language: Language) {
  const option = languageOptions.find((item) => item.code === language);
  document.documentElement.lang = option?.htmlLang ?? "pt-BR";
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("pt");

  useEffect(() => {
    try {
      const storedLanguage = window.localStorage.getItem(STORAGE_KEY);
      if (isLanguage(storedLanguage)) {
        setLanguageState(storedLanguage);
        applyDocumentLanguage(storedLanguage);
        return;
      }
    } catch {
      // The default language remains available when storage is blocked.
    }

    applyDocumentLanguage("pt");
  }, []);

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    applyDocumentLanguage(nextLanguage);

    try {
      window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    } catch {
      // Language switching still works for the current session.
    }
  }, []);

  const value = useMemo<ContentContextValue>(
    () => ({
      content: translations[language],
      language,
      setLanguage,
    }),
    [language, setLanguage],
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

function useContentContext() {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("Content hooks must be used inside ContentProvider.");
  }
  return context;
}

export function useContent() {
  return useContentContext().content;
}

export function useLanguage() {
  const { language, setLanguage } = useContentContext();
  return { language, setLanguage };
}
