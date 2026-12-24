import React, { createContext, useContext, useState } from 'react';
import { useColorScheme } from 'react-native';
import { ThemeMode } from '../types/prompt';

export interface AppColors {
  background: string;
  surface: string;
  surfaceSecondary: string;
  text: string;
  textSecondary: string;
  primary: string;
  primaryLight: string;
  primaryText: string;
  border: string;
  danger: string;
  dangerLight: string;
  success: string;
  inputBg: string;
}

const lightColors: AppColors = {
  background: '#F5F8FC',
  surface: '#FFFFFF',
  surfaceSecondary: '#EBF2FA',
  text: '#0F172A',
  textSecondary: '#475569',
  primary: '#1D4ED8',
  primaryLight: '#DBEAFE',
  primaryText: '#FFFFFF',
  border: '#E2E8F0',
  danger: '#DC2626',
  dangerLight: '#FEE2E2',
  success: '#16A34A',
  inputBg: '#FFFFFF',
};

const darkColors: AppColors = {
  background: '#0B1120',
  surface: '#111827',
  surfaceSecondary: '#1E293B',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  primary: '#3B82F6',
  primaryLight: '#1E3A8A',
  primaryText: '#FFFFFF',
  border: '#1E293B',
  danger: '#EF4444',
  dangerLight: '#450A0A',
  success: '#22C55E',
  inputBg: '#1E293B',
};

interface ThemeContextValue {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  isDark: boolean;
  colors: AppColors;
}

const ThemeContext = createContext<ThemeContextValue>({
  mode: 'system',
  setMode: () => {},
  isDark: false,
  colors: lightColors,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>('system');

  const isDark = mode === 'system' ? systemScheme === 'dark' : mode === 'dark';
  const colors = isDark ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ mode, setMode, isDark, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
