/**
 * Theme Context Provider
 * Manages light/dark theme state and provides theme values to components
 */

import React, {createContext, useContext, useState, useCallback, useEffect} from 'react';
import {useColorScheme} from 'react-native';
import {MMKV} from 'react-native-mmkv';

import {ColorTokens, ColorScheme} from './colors';
import {Typography} from './typography';
import {Spacing, BorderRadius, Elevation} from './spacing';

const storage = new MMKV();
const THEME_STORAGE_KEY = 'theme_preference';

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextType {
  mode: ThemeMode;
  isDark: boolean;
  colors: typeof ColorTokens.light;
  typography: typeof Typography;
  spacing: typeof Spacing;
  borderRadius: typeof BorderRadius;
  elevation: typeof Elevation;
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    const stored = storage.getString(THEME_STORAGE_KEY);
    return (stored as ThemeMode) || 'system';
  });

  const isDark =
    themeMode === 'system'
      ? systemColorScheme === 'dark'
      : themeMode === 'dark';

  const colors = ColorTokens[isDark ? 'dark' : 'light'];

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeMode(mode);
    storage.set(THEME_STORAGE_KEY, mode);
  }, []);

  const value: ThemeContextType = {
    mode: themeMode,
    isDark,
    colors,
    typography: Typography,
    spacing: Spacing,
    borderRadius: BorderRadius,
    elevation: Elevation,
    setTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
