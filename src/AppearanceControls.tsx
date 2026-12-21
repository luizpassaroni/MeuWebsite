import { Menu, Select } from 'glisse';
import { Monitor, Moon, Sun } from 'lucide-react';
import type { Copy, Language } from './content';
import type { Theme } from './preferences';

type Props = {
  t: Copy;
  language: Language;
  theme: Theme;
  onLanguageChange: (value: Language) => void;
  onThemeChange: (value: Theme) => void;
};

export function AppearanceControls({ t, language, theme, onLanguageChange, onThemeChange }: Props) {
  return <div className="header-controls">
    <Select aria-label={t.language} size="lg" value={language} onValueChange={(value) => onLanguageChange(value === 'pt' ? 'pt' : 'en')} items={[{ value: 'pt', label: 'PT' }, { value: 'en', label: 'EN' }]} />
    <Menu aria-label={t.theme} icon={theme === 'dark' ? <Moon /> : theme === 'light' ? <Sun /> : <Monitor />} items={[
      { label: t.system, icon: <Monitor />, onSelect: () => onThemeChange('system') },
      { label: t.light, icon: <Sun />, onSelect: () => onThemeChange('light') },
      { label: t.dark, icon: <Moon />, onSelect: () => onThemeChange('dark') },
    ]} />
  </div>;
}
