import { useId } from 'react';

import { useTheme } from '@/theme/useTheme';

/** Bảng màu riêng cho tranh minh họa (D35) — hai bộ sáng/tối, đổi theo theme. */
export type ArtPalette = {
  skyTop: string;
  skyBottom: string;
  sun: string;
  sunHalo: string;
  cloud: string;
  sea: string;
  seaDeep: string;
  foam: string;
  hull: string;
  hullShade: string;
  stripe: string;
  red: string;
  gold: string;
  window: string;
  mast: string;
  sand: string;
  green: string;
  leaf: string;
  trunk: string;
  rock: string;
  stone: string;
  lamp: string;
  gull: string;
  ink: string;
  badge: string;
  badgeSea: string;
  ring: string;
  bookBlue: string;
  bookRed: string;
  bookGreen: string;
  shelf: string;
  page: string;
  net: string;
  note: string;
};

const LIGHT: ArtPalette = {
  skyTop: '#6FB0EE',
  skyBottom: '#D6EAFD',
  sun: '#FFD54A',
  sunHalo: '#FFF1B8',
  cloud: '#FFFFFF',
  sea: '#2A7DE0',
  seaDeep: '#0D3B8E',
  foam: '#FFFFFF',
  hull: '#FFFFFF',
  hullShade: '#9DB4D3',
  stripe: '#1556B8',
  red: '#D52B1E',
  gold: '#FFCD1F',
  window: '#0F2A5C',
  mast: '#4A6085',
  sand: '#F3D9A4',
  green: '#3FA36B',
  leaf: '#2E8B57',
  trunk: '#8B5A2B',
  rock: '#5E7391',
  stone: '#E8EEF6',
  lamp: '#FFD54A',
  gull: '#0F2A5C',
  ink: '#0D3B8E',
  badge: '#DCEBFC',
  badgeSea: '#9CC7F3',
  ring: '#A9CDF2',
  bookBlue: '#1556B8',
  bookRed: '#C62B21',
  bookGreen: '#1E8E52',
  shelf: '#8B5A2B',
  page: '#FFF8E6',
  net: '#FFFFFF',
  note: '#0D3B8E',
};

const DARK: ArtPalette = {
  skyTop: '#0B1A33',
  skyBottom: '#1F4A87',
  sun: '#E6EEF9',
  sunHalo: '#5A7FB5',
  cloud: '#3A5C8F',
  sea: '#1F5BB0',
  seaDeep: '#0B1A33',
  foam: '#BFD7FF',
  hull: '#DCE6F2',
  hullShade: '#6F86A8',
  stripe: '#2B63B8',
  red: '#E04A3E',
  gold: '#FFD54A',
  window: '#0B1A33',
  mast: '#A9BBD6',
  sand: '#B89B66',
  green: '#2F7D52',
  leaf: '#2A6B47',
  trunk: '#6E4A2A',
  rock: '#3C5378',
  stone: '#C9D6E6',
  lamp: '#FFE08A',
  gull: '#E6EEF9',
  ink: '#BFD7FF',
  badge: '#1A3460',
  badgeSea: '#2C6FD0',
  ring: '#2E5590',
  bookBlue: '#2B63B8',
  bookRed: '#B23A31',
  bookGreen: '#2F7D52',
  shelf: '#5A3E24',
  page: '#E6E0CF',
  net: '#BFD7FF',
  note: '#FFE08A',
};

export function useArtPalette(): ArtPalette {
  return useTheme().colors.scheme === 'dark' ? DARK : LIGHT;
}

/** id gradient duy nhất cho mỗi tranh (useId có ký tự không hợp lệ trong url(#…)). */
export function useSvgId(): string {
  return `a${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
}
