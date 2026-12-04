import { borderRadius, ThemeBorderRadius } from './borderRadius';
import { darkColors, lightColors, ThemeColors } from './colors';
import { shadows, ThemeShadows } from './shadows';
import { spacing, ThemeSpacing } from './spacing';
import { ThemeTypography, typography } from './typography';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedThemeMode = 'light' | 'dark';

export interface AppTheme {
  mode: ResolvedThemeMode;
  isDark: boolean;
  colors: ThemeColors;
  typography: ThemeTypography;
  spacing: ThemeSpacing;
  borderRadius: ThemeBorderRadius;
  shadows: ThemeShadows;
}

export const lightTheme: AppTheme = {
  mode: 'light',
  isDark: false,
  colors: lightColors,
  typography,
  spacing,
  borderRadius,
  shadows,
};

export const darkTheme: AppTheme = {
  mode: 'dark',
  isDark: true,
  colors: darkColors,
  typography,
  spacing,
  borderRadius,
  shadows,
};
