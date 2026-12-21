import { useEffect, useState } from 'react';
import type { Language } from './content';

export type Theme = 'system' | 'light' | 'dark';

export function readPreference(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function savePreference(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* Private storage may be disabled. */ }
}

export function usePreferences(page: 'portfolio' | 'bio' = 'portfolio') {
  // Match the static HTML during hydration; apply browser preferences afterwards.
  const [language, setLanguage] = useState<Language>('pt');
  const [theme, setTheme] = useState<Theme>('system');

  useEffect(() => {
    const saved = readPreference('preferredLang');
    setLanguage(saved === 'pt' || saved === 'en' ? saved : navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en');
    const appearance = readPreference('theme');
    setTheme(appearance === 'light' || appearance === 'dark' ? appearance : 'system');
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
    document.title = page === 'bio'
      ? 'Luiz Passaroni — Links'
      : language === 'pt' ? 'Luiz Passaroni — Desenvolvedor Apple' : 'Luiz Passaroni — Apple Developer';
  }, [language, page]);

  useEffect(() => {
    if (theme === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
  }, [theme]);

  return {
    language, theme,
    changeLanguage: (value: Language) => { setLanguage(value); savePreference('preferredLang', value); },
    changeTheme: (value: Theme) => { setTheme(value); savePreference('theme', value); },
  };
}
