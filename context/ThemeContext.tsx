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

const MIN_TEXT_SCALE = 0.8;
const MAX_TEXT_SCALE = 1.6;

function clampTextScale(value: number) {
  if (!Number.isFinite(value)) return 1;
  return Math.min(MAX_TEXT_SCALE, Math.max(MIN_TEXT_SCALE, value));
}

/** Guards against partially written or hand-edited storage values. */
function parseLastRead(raw: string): LastRead {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const { chapterId, pageIndex } = parsed as Record<string, unknown>;
    if (!Number.isFinite(chapterId) || !Number.isFinite(pageIndex)) return null;
    return {
      chapterId: Number(chapterId),
      pageIndex: Math.max(0, Math.floor(Number(pageIndex))),
    };
  } catch {
    return null;
  }
}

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
          if (!isNaN(parsed)) setTextScaleState(clampTextScale(parsed));
        }
        if (lastReadVal) {
          setLastReadState(parseLastRead(lastReadVal));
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
    const next = clampTextScale(s);
    setTextScaleState(next);
    AsyncStorage.setItem(STORAGE.TEXT_SCALE, String(next)).catch(() => {});
  }, []);

  const saveLastRead = useCallback((chapterId: number, pageIndex: number) => {
    if (!Number.isFinite(chapterId) || !Number.isFinite(pageIndex)) return;
    const val = { chapterId, pageIndex: Math.max(0, Math.floor(pageIndex)) };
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
