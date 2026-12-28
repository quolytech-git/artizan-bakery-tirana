import { useEffect, useState } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { LanguageContext } from './languageContextObj';

const STORAGE_KEY = 'artizan_bakery_lang';

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'sq' ? 'sq' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage failure
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const t = TRANSLATIONS[lang];
  const toggleLanguage = () => setLang((prev) => (prev === 'en' ? 'sq' : 'en'));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
