import type { ReactElement } from 'react';
import Svg, { Circle, G, Line, Path, Polygon, Rect } from 'react-native-svg';

import { starPoints } from '@/components/art/Flag';
import type { ModuleIcon as ModuleIconKey } from '@/db/content-schema';

/**
 * Icon ô tiện ích, vẽ lại theo phong cách ảnh mẫu (D12). Khóa icon lấy từ cột modules.icon;
 * khóa lạ dùng icon mặc định `book` (BR-10).
 */
const BLUE = '#1E6FD9';
const NAVY = '#0D3B8E';
const LIGHT = '#DCEBFC';
const WHITE = '#FFFFFF';
const RED = '#D52B1E';
const GOLD = '#FFCD1F';
const GREEN = '#1E9E5A';

const ICONS: Record<ModuleIconKey, () => ReactElement> = {
  'rules-shield': () => (
    <G>
      <Rect
        x={8}
        y={8}
        width={34}
        height={46}
        rx={4}
        fill={WHITE}
        stroke={NAVY}
        strokeWidth={2.5}
      />
      <Rect x={17} y={4} width={16} height={8} rx={2} fill={BLUE} stroke={NAVY} strokeWidth={2} />
      {[20, 30, 40].map((y) => (
        <G key={y}>
          <Path
            d={`M13 ${y} l3 3 l5 -6`}
            stroke={BLUE}
            strokeWidth={2.5}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Line
            x1={24}
            y1={y}
            x2={36}
            y2={y}
            stroke={NAVY}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        </G>
      ))}
      <Path
        d="M44 30 L58 35 V44 C58 52 51 57 44 60 C37 57 30 52 30 44 V35 Z"
        fill={BLUE}
        stroke={NAVY}
        strokeWidth={2}
      />
      <Path
        d="M37 45 l5 5 l9 -10"
        stroke={WHITE}
        strokeWidth={3.5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  'laptop-globe': () => (
    <G>
      <Rect
        x={10}
        y={12}
        width={44}
        height={30}
        rx={3}
        fill={BLUE}
        stroke={NAVY}
        strokeWidth={2.5}
      />
      <Rect x={14} y={16} width={36} height={22} rx={1} fill={LIGHT} />
      <Path d="M4 46 H60 L56 52 H8 Z" fill={NAVY} />
      <Circle cx={32} cy={27} r={8} fill="none" stroke={NAVY} strokeWidth={2} />
      <Path
        d="M24 27 H40 M32 19 C28 23 28 31 32 35 M32 19 C36 23 36 31 32 35"
        stroke={NAVY}
        strokeWidth={1.6}
        fill="none"
      />
    </G>
  ),
  'law-books': () => (
    <G>
      <Rect x={6} y={36} width={44} height={9} rx={2} fill={BLUE} stroke={NAVY} strokeWidth={2} />
      <Rect x={9} y={45} width={44} height={9} rx={2} fill={NAVY} />
      <Rect
        x={20}
        y={6}
        width={34}
        height={36}
        rx={3}
        fill={RED}
        stroke="#9E1B12"
        strokeWidth={2}
      />
      <Rect x={20} y={38} width={34} height={5} fill={WHITE} stroke="#9E1B12" strokeWidth={1.5} />
      <G stroke={GOLD} strokeWidth={2} fill="none" strokeLinecap="round">
        <Line x1={37} y1={13} x2={37} y2={31} />
        <Line x1={28} y1={17} x2={46} y2={17} />
        <Line x1={32} y1={31} x2={42} y2={31} />
        <Path d="M28 17 L25 25 H31 Z M46 17 L43 25 H49 Z" />
      </G>
    </G>
  ),
  'music-notes': () => (
    <G>
      <Path
        d="M20 54 C14 54 12 48 16 45 C20 42 25 45 24 50 L20 12 C19 6 26 4 28 10 C30 17 22 22 16 28 C10 34 12 44 20 44 C27 44 30 38 26 33 C23 30 18 31 18 35"
        stroke={NAVY}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M38 14 L52 10 V32"
        stroke={BLUE}
        strokeWidth={3}
        fill="none"
        strokeLinejoin="round"
      />
      <Path d="M38 14 V36" stroke={BLUE} strokeWidth={3} />
      <Circle cx={35} cy={37} r={4} fill={BLUE} />
      <Circle cx={49} cy={33} r={4} fill={BLUE} />
      <Path d="M44 42 V56" stroke={GOLD} strokeWidth={3} />
      <Path
        d="M44 42 Q 50 44 52 49"
        stroke={GOLD}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
      <Circle cx={41} cy={57} r={4} fill={GOLD} />
      <Path d="M56 40 V50" stroke={RED} strokeWidth={2.5} />
      <Circle cx={54} cy={51} r={3} fill={RED} />
    </G>
  ),
  'quiz-check': () => (
    <G>
      <Rect
        x={10}
        y={6}
        width={40}
        height={52}
        rx={4}
        fill={WHITE}
        stroke={NAVY}
        strokeWidth={2.5}
      />
      {[
        { y: 18, label: 'A', on: false },
        { y: 30, label: 'B', on: true },
        { y: 42, label: 'C', on: false },
      ].map((o) => (
        <G key={o.y}>
          <Circle
            cx={19}
            cy={o.y}
            r={4.5}
            fill={o.on ? GREEN : WHITE}
            stroke={o.on ? GREEN : BLUE}
            strokeWidth={2}
          />
          <Line
            x1={28}
            y1={o.y}
            x2={42}
            y2={o.y}
            stroke={NAVY}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        </G>
      ))}
      <Circle cx={48} cy={48} r={11} fill={GREEN} stroke={WHITE} strokeWidth={2} />
      <Path
        d="M43 48 l4 4 l7 -8"
        stroke={WHITE}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  book: () => (
    <G>
      <Path
        d="M32 14 C24 8 14 8 6 10 V52 C14 50 24 50 32 56 Z"
        fill={LIGHT}
        stroke={NAVY}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <Path
        d="M32 14 C40 8 50 8 58 10 V52 C50 50 40 50 32 56 Z"
        fill={WHITE}
        stroke={NAVY}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <Path
        d="M12 20 H26 M12 28 H26 M12 36 H24 M38 20 H52 M38 28 H52 M38 36 H50"
        stroke={BLUE}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </G>
  ),
  flag: () => (
    <G>
      <Line x1={10} y1={6} x2={10} y2={58} stroke={NAVY} strokeWidth={3} strokeLinecap="round" />
      <Path d="M12 8 C24 2 36 14 56 8 V36 C36 42 24 30 12 36 Z" fill={RED} />
      <Polygon points={starPoints(33, 22, 8)} fill={GOLD} />
    </G>
  ),
  anchor: () => (
    <G stroke={NAVY} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <Circle cx={32} cy={12} r={5} />
      <Line x1={32} y1={17} x2={32} y2={56} />
      <Line x1={22} y1={26} x2={42} y2={26} />
      <Path d="M10 38 C12 50 22 56 32 56 C42 56 52 50 54 38" stroke={BLUE} />
      <Path d="M6 42 L10 36 L15 41 M58 42 L54 36 L49 41" stroke={BLUE} />
    </G>
  ),
  star: () => (
    <G>
      <Circle cx={32} cy={32} r={26} fill={RED} />
      <Polygon points={starPoints(32, 33, 18)} fill={GOLD} />
    </G>
  ),
};

export function ModuleIcon({ name, size = 56 }: { name: string; size?: number }) {
  const render = ICONS[name as ModuleIconKey] ?? ICONS.book;
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" accessibilityElementsHidden>
      {render()}
    </Svg>
  );
}
