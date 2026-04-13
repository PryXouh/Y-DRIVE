export const Colors = {
  // Primaires
  navy: '#0D0E1A',
  navyMid: '#1A1B2E',
  navyLight: '#252640',

  // Accent violet
  violet: '#7C6AF5',
  violetLight: '#A99FF8',
  violetBg: '#1E1C3A',
  violetBgLight: '#F0EEFF',

  // Sémantiques
  success: '#2DD4A0',
  successBg: '#0D2E24',
  warning: '#F59E0B',
  warningBg: '#2D2010',
  danger: '#F87171',
  dangerBg: '#2D1414',
  info: '#60A5FA',
  infoBg: '#0D1E36',

  // Neutres
  white: '#FFFFFF',
  gray50: '#F8F9FF',
  gray100: '#EEEEF5',
  gray200: '#D0D0E0',
  gray400: '#8A8AA8',
  gray600: '#4A4A6A',
  gray800: '#1E1E32',

  // Surfaces (dark mode natif)
  surface1: '#12131F',  // fond principal
  surface2: '#1A1B2E',  // cartes
  surface3: '#22243A',  // éléments surélevés
  border: '#2A2C44',
  borderLight: '#3A3C58',
};

export const Typography = {
  // Tailles
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  xxl: 30,
  xxxl: 38,

  // Poids
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,

  // Familles
  sans: 'System',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const Radii = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  xxl: 28,
  full: 999,
};

export const Shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  subtle: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
};
