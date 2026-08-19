/**
 * KOMIK Design System Tokens
 * Based on PRD §2.1 — all values theme-aware
 */

export const Colors = {
  dark: {
    bgPrimary: '#0D0D0D',
    bgSurface: '#1A1A1A',
    bgSurfaceRaised: '#232323',
    textPrimary: '#FFFFFF',
    textSecondary: '#9A9A9A',
    accentPrimary: '#FF6A1A',
    accentOnAccent: '#FFFFFF',
    borderDefault: '#2A2A2A',
    ratingStar: '#FF9900',
    statusSuccess: '#3DDC84',
    statusDanger: '#FF4D4D',
  },
  light: {
    bgPrimary: '#FAF6F0',
    bgSurface: '#FFFFFF',
    bgSurfaceRaised: '#F2ECE3',
    textPrimary: '#1A1A1A',
    textSecondary: '#6B6B6B',
    accentPrimary: '#FF6A1A',
    accentOnAccent: '#FFFFFF',
    borderDefault: '#E5DDD0',
    ratingStar: '#FF9900',
    statusSuccess: '#2FAE68',
    statusDanger: '#E23A3A',
  },
} as const;

export type ThemeColors = typeof Colors.dark;

export const Typography = {
  display: {
    fontSize: 26,
    fontWeight: '800' as const,
    letterSpacing: 0.5,
    textTransform: 'uppercase' as const,
  },
  headline: {
    fontSize: 20,
    fontWeight: '700' as const,
    letterSpacing: 0.3,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '800' as const,
    letterSpacing: 1.2,
    textTransform: 'uppercase' as const,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
    lineHeight: 21,
  },
  bodySmall: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 18,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
  },
  captionSmall: {
    fontSize: 11,
    fontWeight: '400' as const,
  },
  label: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  button: {
    fontSize: 14,
    fontWeight: '700' as const,
    letterSpacing: 0.5,
    textTransform: 'uppercase' as const,
  },
} as const;

export const Spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const Radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
} as const;

export const TabBarHeight = 64;
