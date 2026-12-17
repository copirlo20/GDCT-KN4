/** Design token (docs/02 §2). Mọi màu/cỡ chữ/khoảng cách trong component lấy từ đây (CR-06). */

export const fonts = {
  regular: 'BVP-Regular',
  italic: 'BVP-Italic',
  medium: 'BVP-Medium',
  semibold: 'BVP-SemiBold',
  bold: 'BVP-Bold',
  condensedBold: 'RC-Bold',
  condensedExtraBold: 'RC-ExtraBold',
} as const;

/** Nguồn file font — nạp bằng useFonts() trong layout gốc (D23). */
export const FONT_SOURCES = {
  [fonts.regular]: require('../../assets/fonts/BeVietnamPro_400Regular.ttf'),
  [fonts.italic]: require('../../assets/fonts/BeVietnamPro_400Regular_Italic.ttf'),
  [fonts.medium]: require('../../assets/fonts/BeVietnamPro_500Medium.ttf'),
  [fonts.semibold]: require('../../assets/fonts/BeVietnamPro_600SemiBold.ttf'),
  [fonts.bold]: require('../../assets/fonts/BeVietnamPro_700Bold.ttf'),
  [fonts.condensedBold]: require('../../assets/fonts/RobotoCondensed_700Bold.ttf'),
  [fonts.condensedExtraBold]: require('../../assets/fonts/RobotoCondensed_800ExtraBold.ttf'),
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 8, md: 16, pill: 999 } as const;

/** Hệ số cỡ chữ người dùng chọn (FR-08.1). */
export const FONT_SCALES = [0.875, 1, 1.125, 1.25, 1.5] as const;
export const DEFAULT_FONT_SCALE_INDEX = 1;

/** Giới hạn phóng chữ theo cài đặt hệ thống (docs/02 §2.3). */
export const MAX_SCALE_DISPLAY = 1.2;
export const MAX_SCALE_BODY = 1.6;

export type ThemeColors = {
  scheme: 'light' | 'dark';
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textSecondary: string;
  textOnPrimary: string;
  primary: string;
  link: string;
  navy: string;
  red: string;
  gold: string;
  green: string;
  divider: string;
  tileBorder: string;
  tileGradient: [string, string];
  skyGradient: [string, string];
  headerGradient: [string, string];
  pillGradient: [string, string];
  waveDark: string;
  waveLight: string;
  highlight: string;
  correctBg: string;
  wrongBg: string;
  badgeBg: string;
  badgeText: string;
  placeholderBg: string;
  placeholderText: string;
  shadow: string;
  overlay: string;
  toastBg: string;
  toastText: string;
  toastAction: string;
  navyFill: string;
  /** Nền nút chính, chữ trắng đạt tương phản ≥ 4.5:1 ở cả hai chế độ. */
  primaryFill: string;
  iconBackdrop: string;
};

export const lightColors: ThemeColors = {
  scheme: 'light',
  background: '#EEF6FF',
  surface: '#FFFFFF',
  surfaceAlt: '#DCEBFC',
  text: '#0F2A5C',
  textSecondary: '#4A6085',
  textOnPrimary: '#FFFFFF',
  primary: '#1556B8',
  link: '#1966CB',
  navy: '#0D3B8E',
  red: '#D52B1E',
  gold: '#FFCD1F',
  green: '#1E9E5A',
  divider: '#D5E3F3',
  tileBorder: '#A9CDF2',
  tileGradient: ['#FFFFFF', '#DCEBFC'],
  skyGradient: ['#4E9FEA', '#CFE6FB'],
  headerGradient: ['#1556B8', '#0D3B8E'],
  pillGradient: ['#FFFFFF', '#E3F0FF'],
  waveDark: '#1E6FD9',
  waveLight: '#7DB5F0',
  highlight: 'rgba(255, 205, 31, 0.45)',
  correctBg: '#E3F6EC',
  wrongBg: '#FDE7E5',
  badgeBg: '#DCEBFC',
  badgeText: '#0D3B8E',
  placeholderBg: '#FFF3C4',
  placeholderText: '#7A5B00',
  shadow: '#0D3B8E',
  overlay: 'rgba(11, 26, 51, 0.45)',
  toastBg: 'rgba(15, 42, 92, 0.95)',
  toastText: '#FFFFFF',
  toastAction: '#FFCD1F',
  navyFill: '#0D3B8E',
  primaryFill: '#1556B8',
  iconBackdrop: 'transparent',
};

export const darkColors: ThemeColors = {
  scheme: 'dark',
  background: '#0B1A33',
  surface: '#132849',
  surfaceAlt: '#1A3460',
  text: '#E6EEF9',
  textSecondary: '#A9BBD6',
  textOnPrimary: '#FFFFFF',
  primary: '#5AA2FF',
  link: '#7DB5FF',
  navy: '#BFD7FF',
  red: '#FF6B5E',
  gold: '#FFD54A',
  green: '#4CD38A',
  divider: '#24406B',
  tileBorder: '#2E5590',
  tileGradient: ['#173260', '#132849'],
  skyGradient: ['#0B1A33', '#163A6E'],
  headerGradient: ['#163A6E', '#0B1A33'],
  pillGradient: ['#173260', '#1A3460'],
  waveDark: '#2C6FD0',
  waveLight: '#24406B',
  highlight: 'rgba(255, 213, 74, 0.35)',
  correctBg: '#123D2A',
  wrongBg: '#4A1F1C',
  badgeBg: '#1A3460',
  badgeText: '#BFD7FF',
  placeholderBg: '#4A3B0B',
  placeholderText: '#FFE08A',
  shadow: '#000000',
  overlay: 'rgba(0, 0, 0, 0.55)',
  toastBg: 'rgba(230, 238, 249, 0.96)',
  toastText: '#0B1A33',
  toastAction: '#1556B8',
  navyFill: '#163A6E',
  primaryFill: '#2B63B8',
  iconBackdrop: '#DCEBFC',
};
