export interface ThemeColors {
  background: string;
  surface: string;
  surfaceElevated: string;
  textPrimary: string;
  textSecondary: string;
  primary: string;
  primaryPressed: string;
  primaryGradientStart: string;
  primaryGradientEnd: string;
  onPrimary: string;
  border: string;
  divider: string;
  iconMuted: string;
  iconPrimary: string;
  error: string;
  success: string;
  disabled: string;
  onDisabled: string;
}

export const lightColors: ThemeColors = {
  background: '#FFFFFF',
  surface: '#F4F4F4',
  surfaceElevated: '#FFFFFF',
  textPrimary: '#1E1E2D',
  textSecondary: '#A2A2A7',
  primary: '#0066FF',
  primaryPressed: '#0052CC',
  primaryGradientStart: '#00FFE5',
  primaryGradientEnd: '#0066FF',
  onPrimary: '#FFFFFF',
  border: '#F4F4F4',
  divider: '#F4F4F4',
  iconMuted: '#A2A2A7',
  iconPrimary: '#1E1E2D',
  error: '#E53935',
  success: '#10B981',
  disabled: '#D1D5DB',
  onDisabled: '#9CA3AF',
};

export const darkColors: ThemeColors = {
  background: '#161622',
  surface: '#1E1E2D',
  surfaceElevated: '#1E1E2D',
  textPrimary: '#FFFFFF',
  textSecondary: '#A2A2A7',
  primary: '#0066FF',
  primaryPressed: '#0052CC',
  primaryGradientStart: '#00FFE5',
  primaryGradientEnd: '#0066FF',
  onPrimary: '#FFFFFF',
  border: '#232533',
  divider: '#232533',
  iconMuted: '#A2A2A7',
  iconPrimary: '#FFFFFF',
  error: '#F87171',
  success: '#34D399',
  disabled: '#232533',
  onDisabled: '#6B7280',
};
