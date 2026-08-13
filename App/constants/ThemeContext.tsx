import React, { createContext, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';

export type ThemeMode = 'dark' | 'light';

export interface ThemeColors {
  mode: ThemeMode;
  isDark: boolean;
  bgCanvas: string;
  bgSidebar: string;
  bgPanel: string;
  bgSubtle: string;
  bgInput: string;
  borderColor: string;
  borderSubtle: string;
  primaryBlue: string;
  brightBlue: string;
  textPrimary: string;
  textMuted: string;
  textSubtle: string;
  chartBg: string;
  chartGrid: string;
  cardBg: string;
  glassBg: string;
  accentBg: string;
  shadowColor: string;
}

export const darkThemeColors: ThemeColors = {
  mode: 'dark',
  isDark: true,
  bgCanvas: '#1C262B',  // Deep dark slate charcoal base
  bgSidebar: '#212D32', // Elevated dark slate
  bgPanel: '#273338',   // Exact user palette bottom band
  bgSubtle: '#2F4045',  // Subtle deep slate highlight
  bgInput: '#1F292E',   // Dark input container
  borderColor: '#394E4E', // Evergreen border tint
  borderSubtle: '#2B3D3E',
  primaryBlue: '#9CB080', // Exact user palette top sage band
  brightBlue: '#B0C696',  // Bright luminous sage highlight
  textPrimary: '#F2F7EE', // Crisp soft pale mint white
  textMuted: '#A0B49F',   // Soft muted sage
  textSubtle: '#618764',  // Exact user palette mid-moss band
  chartBg: '#273338',
  chartGrid: '#2B5748',   // Exact user palette evergreen band
  cardBg: '#232E33',
  glassBg: '#273338',
  accentBg: '#9CB080',
  shadowColor: '#101618',
};

export const lightThemeColors: ThemeColors = {
  mode: 'light',
  isDark: false,
  bgCanvas: '#E8F5E9',  // Exact user palette pale mint off-white
  bgSidebar: '#FFFFFF', // Clean white
  bgPanel: '#FFFFFF',   // Clean card panel
  bgSubtle: '#D7EED9',  // Soft celadon mint highlight
  bgInput: '#FFFFFF',
  borderColor: '#A5D6A7',// Exact user palette soft sage border
  borderSubtle: '#C8E6C9',
  primaryBlue: '#1B5E20', // Exact user palette deep forest green
  brightBlue: '#66BB6A',  // Exact user palette vibrant leaf green
  textPrimary: '#134617', // Deep botanical forest charcoal
  textMuted: '#2E7D32',   // Refined foliage green
  textSubtle: '#5C9A61',  // Soft leaf green
  chartBg: '#FFFFFF',
  chartGrid: '#E8F5E9',
  cardBg: '#FFFFFF',
  glassBg: '#FFFFFF',
  accentBg: '#1B5E20',
  shadowColor: '#1B5E20',
};

interface ThemeContextType {
  theme: ThemeMode;
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'dark',
  colors: darkThemeColors,
  isDark: true,
  toggleTheme: () => {},
  setTheme: () => {},
});

const THEME_STORAGE_KEY = 'jal_drishti_theme';

const getInitialTheme = (): ThemeMode => {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null;
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      /* ignore */
    }
  }
  return 'dark';
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);

  const colors = theme === 'dark' ? darkThemeColors : lightThemeColors;
  const isDark = theme === 'dark';

  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.documentElement.style.backgroundColor = isDark ? '#1C262B' : '#E8F5E9';
      document.body.style.backgroundColor = isDark ? '#1C262B' : '#E8F5E9';
    }
  }, [isDark]);

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, mode);
      } catch {
        /* ignore */
      }
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, colors, isDark, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
