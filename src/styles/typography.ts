import { TextStyle } from 'react-native';

export interface ThemeTypography {
  brandWordmark: TextStyle;
  h1: TextStyle;
  h2: TextStyle;
  button: TextStyle;
  body: TextStyle;
  bodyMedium: TextStyle;
  label: TextStyle;
  caption: TextStyle;
}

export const typography: ThemeTypography = {
  brandWordmark: {
    fontSize: 35,
    lineHeight: 35,
    fontWeight: '600',
    letterSpacing: 1,
  },
  h1: {
    fontSize: 32,
    lineHeight: 32,
    fontWeight: '500',
  },
  h2: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '600',
  },
  button: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
  },
  bodyMedium: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
  label: {
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '400',
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400',
  },
};
