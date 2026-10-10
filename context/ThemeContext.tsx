import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getTheme } from '../constants/theme';

type ThemeMode = 'light' | 'dark';
type Language = 'en' | 'ur';
type LastRead = { chapterId: number; pageIndex: number } | null;

const STORAGE = {
  THEME: '@uc_theme',
  LANG: '@uc_lang',
  TEXT_SCALE: '@uc_text_scale',
  LAST_READ: '@uc_last_read',
};

type ThemeContextValue = {
  mode: ThemeMode;
  theme: ReturnType<typeof getTheme>;
  setMode: (m: ThemeMode) => void;
  toggleMode: () => void;
  lang: Language;
  setLang: (l: Language) => void;
  textScale: number;
  setTextScale: (s: number) => void;
  lastRead: LastRead;
  saveLastRead: (chapterId: number, pageIndex: number) => void;
  prefsLoaded: boolean;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>('light');
  const [lang, setLangState] = useState<Language>('ur');
  const [textScale, setTextScaleState] = useState<number>(1.0);
  const [lastRead, setLastReadState] = useState<LastRead>(null);
  const [prefsLoaded, setPrefsLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.multiGet([STORAGE.THEME, STORAGE.LANG, STORAGE.TEXT_SCALE, STORAGE.LAST_READ])
      .then(([[, themeVal], [, langVal], [, scaleVal], [, lastReadVal]]) => {
        if (themeVal === 'dark' || themeVal === 'light') setModeState(themeVal);
        if (langVal === 'en' || langVal === 'ur') setLangState(langVal);
        if (scaleVal) {
          const parsed = parseFloat(scaleVal);
          if (!isNaN(parsed)) setTextScaleState(parsed);
        }
        if (lastReadVal) {
          try { setLastReadState(JSON.parse(lastReadVal)); } catch {}
        }
      })
      .catch(() => {})
      .finally(() => setPrefsLoaded(true));
  }, []);

  const setMode = useCallback((m: ThemeMode) => {
    setModeState(m);
    AsyncStorage.setItem(STORAGE.THEME, m).catch(() => {});
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((m) => {
      const next: ThemeMode = m === 'light' ? 'dark' : 'light';
      AsyncStorage.setItem(STORAGE.THEME, next).catch(() => {});
      return next;
    });
  }, []);

  const setLang = useCallback((l: Language) => {
    setLangState(l);
    AsyncStorage.setItem(STORAGE.LANG, l).catch(() => {});
  }, []);

  const setTextScale = useCallback((s: number) => {
    setTextScaleState(s);
    AsyncStorage.setItem(STORAGE.TEXT_SCALE, String(s)).catch(() => {});
  }, []);

  const saveLastRead = useCallback((chapterId: number, pageIndex: number) => {
    const val = { chapterId, pageIndex };
    setLastReadState(val);
    AsyncStorage.setItem(STORAGE.LAST_READ, JSON.stringify(val)).catch(() => {});
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      theme: getTheme(mode),
      setMode,
      toggleMode,
      lang,
      setLang,
      textScale,
      setTextScale,
      lastRead,
      saveLastRead,
      prefsLoaded,
    }),
    [mode, lang, textScale, lastRead, prefsLoaded, setMode, toggleMode, setLang, setTextScale, saveLastRead],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useAppTheme must be used within ThemeProvider');
  return ctx;
}
