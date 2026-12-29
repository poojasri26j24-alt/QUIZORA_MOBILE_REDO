export interface ThemeColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  primary: string;
  primaryDark: string;
  primarySoft: string;
  accent: string;
  accentSoft: string;
  coral: string;
  coralSoft: string;
  success: string;
  successSoft: string;
  error: string;
  errorSoft: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  white: string;
  onAccent: string;
  onPrimary: string;
}

export const LightThemeColors: ThemeColors = {
  background: '#F9F8F6',
  surface: '#FFFFFF',
  surfaceAlt: '#F2EFE9',
  border: '#E7E2D8',
  primary: '#2B1F42',
  primaryDark: '#1A1423',
  primarySoft: '#EFEBF7',
  accent: '#E89B2D',
  accentSoft: '#FEF5E4',
  coral: '#D95843',
  coralSoft: '#FDECE9',
  success: '#10B981',
  successSoft: '#E6F7F1',
  error: '#EF4444',
  errorSoft: '#FEECEC',
  textPrimary: '#17141F',
  textSecondary: '#595363',
  textMuted: '#8B8596',
  white: '#FFFFFF',
  onAccent: '#17141F',
  onPrimary: '#FFFFFF',
};

export const DarkThemeColors: ThemeColors = {
  background: '#110F18',
  surface: '#1B1726',
  surfaceAlt: '#252033',
  border: '#2F2940',
  primary: '#9D82E6',
  primaryDark: '#14101F',
  primarySoft: '#2A2240',
  accent: '#F5B041',
  accentSoft: '#2E2414',
  coral: '#F0715E',
  coralSoft: '#331E1B',
  success: '#34D399',
  successSoft: '#132D24',
  error: '#F87171',
  errorSoft: '#331B1B',
  textPrimary: '#F7F5FA',
  textSecondary: '#B8B1C4',
  textMuted: '#7D768A',
  white: '#FFFFFF',
  onAccent: '#17141F',
  onPrimary: '#110F18',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const Radii = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 22,
  pill: 999,
} as const;

export const Typography = {
  brand: {
    fontSize: 26,
    fontWeight: '800' as const,
    letterSpacing: 0.6,
  },
  h1: {
    fontSize: 24,
    fontWeight: '800' as const,
    lineHeight: 30,
  },
  h2: {
    fontSize: 18,
    fontWeight: '700' as const,
    lineHeight: 24,
  },
  h3: {
    fontSize: 16,
    fontWeight: '700' as const,
    lineHeight: 22,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
    lineHeight: 22,
  },
  bodySmall: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 19,
  },
  caption: {
    fontSize: 12,
    fontWeight: '600' as const,
    lineHeight: 16,
  },
  overline: {
    fontSize: 10,
    fontWeight: '800' as const,
    letterSpacing: 1.2,
  },
} as const;
