import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Theme } from '@/types';

interface ThemeState {
  currentTheme: Theme;
  isSystemTheme: boolean;
}

const initialState: ThemeState = {
  currentTheme: 'system',
  isSystemTheme: true,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.currentTheme = action.payload;
      state.isSystemTheme = action.payload === 'system';
    },
    toggleTheme: (state) => {
      if (state.currentTheme === 'light') {
        state.currentTheme = 'dark';
      } else if (state.currentTheme === 'dark') {
        state.currentTheme = 'light';
      }
      state.isSystemTheme = false;
    },
  },
});

export const { setTheme, toggleTheme } = themeSlice.actions;
export default themeSlice.reducer; 