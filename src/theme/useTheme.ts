import { useMemo } from 'react';
import { StyleSheet, useColorScheme } from 'react-native';

import { useSettings } from '@/stores/settingsStore';

import { DEFAULT_FONT_SCALE_INDEX, FONT_SCALES, darkColors, fonts, lightColors } from './tokens';

export type Theme = ReturnType<typeof buildTheme>;

function buildTheme(dark: boolean, fontScale: number) {
  const colors = dark ? darkColors : lightColors;
  const s = (n: number) => Math.round(n * fontScale);
  /** Kiểu chữ nội dung — nhân hệ số cỡ chữ người dùng (FR-08). */
  const reading = StyleSheet.create({
    h1: { fontFamily: fonts.bold, fontSize: s(22), lineHeight: s(30), color: colors.text },
    label: { fontFamily: fonts.semibold, fontSize: s(15), lineHeight: s(20), color: colors.link },
    body: { fontFamily: fonts.regular, fontSize: s(16), lineHeight: s(26), color: colors.text },
    bodyBold: { fontFamily: fonts.bold },
    bodyItalic: { fontFamily: fonts.italic },
    question: {
      fontFamily: fonts.semibold,
      fontSize: s(18),
      lineHeight: s(26),
      color: colors.text,
    },
  });
  /** Kiểu chữ giao diện — không nhân hệ số người dùng. */
  const type = StyleSheet.create({
    displayXL: { fontFamily: fonts.condensedExtraBold, fontSize: 30, lineHeight: 34 },
    displayL: { fontFamily: fonts.condensedBold, fontSize: 21, lineHeight: 26 },
    tileLabel: { fontFamily: fonts.condensedBold, fontSize: 15, lineHeight: 18 },
    ribbon: {
      fontFamily: fonts.condensedExtraBold,
      fontSize: 20,
      lineHeight: 24,
      letterSpacing: 2,
    },
    headerTitle: { fontFamily: fonts.semibold, fontSize: 17, lineHeight: 22 },
    title: { fontFamily: fonts.bold, fontSize: 18, lineHeight: 24, color: colors.text },
    rowTitle: { fontFamily: fonts.semibold, fontSize: 15, lineHeight: 21, color: colors.text },
    text: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22, color: colors.text },
    caption: {
      fontFamily: fonts.regular,
      fontSize: 13,
      lineHeight: 18,
      color: colors.textSecondary,
    },
    button: { fontFamily: fonts.semibold, fontSize: 15, lineHeight: 20 },
    sectionHeader: {
      fontFamily: fonts.condensedBold,
      fontSize: 14,
      lineHeight: 18,
      letterSpacing: 0.5,
      color: colors.navy,
    },
  });
  return { colors, dark, fontScale, reading, type };
}

/** Theme hiện hành: kết hợp chế độ hệ thống với cài đặt người dùng (FR-09). */
export function useTheme() {
  const system = useColorScheme();
  const mode = useSettings((s) => s.themeMode);
  const scaleIndex = useSettings((s) => s.fontScaleIndex);
  const dark = mode === 'dark' || (mode === 'system' && system === 'dark');
  const fontScale = FONT_SCALES[scaleIndex] ?? FONT_SCALES[DEFAULT_FONT_SCALE_INDEX];
  return useMemo(() => buildTheme(dark, fontScale), [dark, fontScale]);
}
