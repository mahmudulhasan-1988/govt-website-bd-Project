import React, { createContext, useContext, useState, useCallback } from 'react';
import { getTranslation } from '../lib/i18n';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  // Set default language to Bengali ('bn') per user request!
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('tourism_lang');
      return saved || 'bn';
    } catch (e) {
      return 'bn';
    }
  });

  // t('nav.home') — safe nested accessor
  const t = useCallback(
    (key) => getTranslation(lang, key),
    [lang]
  );

  const changeLang = useCallback((code) => {
    setLang(code);
    try {
      localStorage.setItem('tourism_lang', code);
    } catch (e) {}
    document.documentElement.lang = code;
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

/** useLanguage() — use anywhere inside the app */
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}
