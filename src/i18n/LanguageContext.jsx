import React, { createContext, useContext, useEffect, useMemo } from "react";
import { translations } from "./translations";

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  useEffect(() => {
    document.documentElement.lang = "en";
    window.localStorage.removeItem("lang");
  }, []);

  const value = useMemo(() => {
    const t = (key) => translations.en[key] ?? key;
    return { t };
  }, []);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
