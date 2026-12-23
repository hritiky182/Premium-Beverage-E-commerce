import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_BUSINESS_CONFIG, LanguageCode } from "@/config/business";
import { TRANSLATIONS, Translations } from "@/data/translations";

const LANGUAGE_STORAGE_KEY = "safa_meknes_language_v1";

interface LanguageContextValue {
  language: LanguageCode;
  isRtl: boolean;
  t: Translations;
  setLanguage: (lang: LanguageCode) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === "fr" || saved === "ar") {
      return saved;
    }
  } catch {
    // Ignore storage access issues
  }
  return DEFAULT_BUSINESS_CONFIG.defaultLanguage;
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<LanguageCode>(getInitialLanguage);

  useEffect(() => {
    const dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", language);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access issues
    }
  }, [language]);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === "fr" ? "ar" : "fr"));
  };

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      isRtl: language === "ar",
      t: TRANSLATIONS[language] as Translations,
      setLanguage,
      toggleLanguage,
    }),
    [language]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
