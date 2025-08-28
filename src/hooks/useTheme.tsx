import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { setTheme } from '@/store/slices/themeSlice';
import { Theme, ThemeColors } from '@/types';
import { COLORS } from '@/constants';

interface ThemeContextType {
  theme: Theme;
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const dispatch = useDispatch();
  const currentTheme = useSelector((state: RootState) => state.theme.currentTheme);
  const isSystemTheme = useSelector((state: RootState) => state.theme.isSystemTheme);

  const [theme, setCurrentTheme] = useState<Theme>(currentTheme);

  useEffect(() => {
    if (isSystemTheme && systemColorScheme) {
      setCurrentTheme(systemColorScheme);
    } else {
      setCurrentTheme(currentTheme);
    }
  }, [currentTheme, isSystemTheme, systemColorScheme]);

  const getThemeColors = (): ThemeColors => {
    if (theme === 'dark') {
      return {
        primary: COLORS.primary[500],
        secondary: COLORS.secondary[500],
        background: COLORS.secondary[900],
        surface: COLORS.secondary[800],
        text: COLORS.secondary[50],
        textSecondary: COLORS.secondary[300],
        border: COLORS.secondary[700],
        success: COLORS.success[500],
        warning: COLORS.warning[500],
        error: COLORS.error[500],
      };
    }

    return {
      primary: COLORS.primary[600],
      secondary: COLORS.secondary[600],
      background: COLORS.secondary[50],
      surface: 'white',
      text: COLORS.secondary[900],
      textSecondary: COLORS.secondary[600],
      border: COLORS.secondary[200],
      success: COLORS.success[600],
      warning: COLORS.warning[600],
      error: COLORS.error[600],
    };
  };

  const handleToggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    dispatch(setTheme(newTheme));
  };

  const handleSetTheme = (newTheme: Theme) => {
    dispatch(setTheme(newTheme));
  };

  const value: ThemeContextType = {
    theme,
    colors: getThemeColors(),
    isDark: theme === 'dark',
    toggleTheme: handleToggleTheme,
    setTheme: handleSetTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}; 