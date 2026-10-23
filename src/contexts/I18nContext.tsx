import React, { createContext, useContext, useState, useEffect } from 'react';
import { LanguageCode } from '../types';
import { translations, Translations } from '../i18n/translations';

interface I18nContextType {
  lang: LanguageCode;
  setLang: (newLang: LanguageCode) => void;
  t: Translations;
}

const I18nContext = createContext<I18nContextType | null>(null);

function detectBrowserLanguage(): LanguageCode {
  try {
    const navLang = navigator.language || (navigator as any).userLanguage || '';
    if (navLang.startsWith('pt')) return 'pt-BR';
    if (navLang.startsWith('es')) return 'es';
    if (navLang.startsWith('en')) return 'en';
  } catch (e) {
    // fallback
  }
  return 'pt-BR'; // Fallback per specification
}

export const I18nProvider: React.FC<{ 
  children: React.ReactNode; 
  initialLang?: LanguageCode;
  onLanguageChange?: (lang: LanguageCode) => void;
}> = ({ children, initialLang, onLanguageChange }) => {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    if (initialLang) return initialLang;
    const stored = localStorage.getItem('notes_plus_lang') as LanguageCode;
    if (stored && ['pt-BR', 'en', 'es'].includes(stored)) {
      return stored;
    }
    return detectBrowserLanguage();
  });

  useEffect(() => {
    if (initialLang && initialLang !== lang) {
      setLangState(initialLang);
    }
  }, [initialLang]);

  const setLang = (newLang: LanguageCode) => {
    setLangState(newLang);
    localStorage.setItem('notes_plus_lang', newLang);
    if (onLanguageChange) {
      onLanguageChange(newLang);
    }
  };

  const t = translations[lang] || translations['pt-BR'];

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = (): I18nContextType => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};
