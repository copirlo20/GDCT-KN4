import type { ReactNode } from 'react';
import Svg, { Circle, G, Line, Path, Polygon, Rect } from 'react-native-svg';

import { starPoints } from './Flag';
import { useArtPalette, type ArtPalette } from './palette';
import { FlagPole, Lighthouse, Ship } from './parts';

/** Huy hiệu tròn nhỏ (D35): đầu chương/phần, màn trống. Vẽ trong viewBox 64×64. */
export type VignetteName =
  'anchor' | 'helm' | 'compass' | 'lighthouse' | 'binoculars' | 'emblem' | 'ship' | 'flag';

/** Thứ tự xoay vòng cho đầu chương. */
export const CHAPTER_VIGNETTES: readonly VignetteName[] = [
  'anchor',
  'helm',
  'compass',
  'lighthouse',
  'emblem',
  'ship',
  'flag',
];

/** Chọn huy hiệu ổn định theo khóa (cùng một chương luôn ra cùng một hình). */
export function vignetteFor(seed: string): VignetteName {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return CHAPTER_VIGNETTES[Math.abs(h) % CHAPTER_VIGNETTES.length] ?? 'anchor';
}

const stroke = (p: ArtPalette, w = 3.5) => ({
  stroke: p.ink,
  strokeWidth: w,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  fill: 'none',
});

const DRAW: Record<VignetteName, (p: ArtPalette) => ReactNode> = {
  anchor: (p) => (
    <>
      <Circle cx={32} cy={15} r={4} {...stroke(p, 3)} />
      <Line x1={32} y1={19} x2={32} y2={49} {...stroke(p)} />
      <Line x1={23} y1={25} x2={41} y2={25} {...stroke(p)} />
      <Path d="M17 38 Q 19 50 32 50 Q 45 50 47 38" {...stroke(p)} />
      <Polygon points="13,40 17,33 21,40" fill={p.ink} />
      <Polygon points="43,40 47,33 51,40" fill={p.ink} />
    </>
  ),
  helm: (p) => (
    <>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const r = (a * Math.PI) / 180;
        return (
          <Line
            key={a}
            x1={32 + 4 * Math.cos(r)}
            y1={32 + 4 * Math.sin(r)}
            x2={32 + 20 * Math.cos(r)}
            y2={32 + 20 * Math.sin(r)}
            {...stroke(p, 3)}
          />
        );
      })}
      <Circle cx={32} cy={32} r={12} {...stroke(p, 3.5)} />
      <Circle cx={32} cy={32} r={4} fill={p.gold} stroke={p.ink} strokeWidth={2} />
    </>
  ),
  compass: (p) => (
    <>
      <Circle cx={32} cy={32} r={17} fill={p.hull} stroke={p.ink} strokeWidth={2.5} />
      {[0, 90, 180, 270].map((a) => {
        const r = (a * Math.PI) / 180;
        return (
          <Line
            key={a}
            x1={32 + 13 * Math.cos(r)}
            y1={32 + 13 * Math.sin(r)}
            x2={32 + 16 * Math.cos(r)}
            y2={32 + 16 * Math.sin(r)}
            stroke={p.ink}
            strokeWidth={1.6}
          />
        );
      })}
      <Polygon points="32,17 36.5,32 27.5,32" fill={p.red} />
      <Polygon points="32,47 36.5,32 27.5,32" fill={p.mast} />
      <Circle cx={32} cy={32} r={2.6} fill={p.gold} />
    </>
  ),
  lighthouse: (p) => <Lighthouse p={p} x={32} y={52} s={0.56} beams={false} />,
  binoculars: (p) => (
    <>
      <Rect x={17} y={18} width={12} height={16} rx={3} fill={p.ink} />
      <Rect x={35} y={18} width={12} height={16} rx={3} fill={p.ink} />
      <Rect x={28} y={22} width={8} height={7} rx={1.5} fill={p.ink} />
      <Circle cx={22} cy={39} r={9} fill={p.window} stroke={p.ink} strokeWidth={3.5} />
      <Circle cx={42} cy={39} r={9} fill={p.window} stroke={p.ink} strokeWidth={3.5} />
      <Circle cx={19.5} cy={36.5} r={2.2} fill={p.badgeSea} />
      <Circle cx={39.5} cy={36.5} r={2.2} fill={p.badgeSea} />
    </>
  ),
  emblem: (p) => (
    <>
      <Circle cx={32} cy={30} r={15} fill={p.red} stroke={p.gold} strokeWidth={2} />
      <Polygon points={starPoints(32, 30.5, 11)} fill={p.gold} />
      <Path d="M14 40 Q 20 50 32 52 Q 44 50 50 40" {...stroke(p, 2.4)} stroke={p.gold} />
    </>
  ),
  ship: (p) => (
    <G>
      <Ship p={p} x={6} y={44} s={0.38} />
    </G>
  ),
  flag: (p) => <FlagPole p={p} x={22} y={52} h={38} s={1.05} />,
};

export function Vignette({ name, size = 64 }: { name: VignetteName; size?: number }) {
  const p = useArtPalette();
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Circle cx={32} cy={32} r={30} fill={p.badge} />
      <Path d="M3.1 40 A 30 30 0 0 0 60.9 40 Z" fill={p.badgeSea} opacity={0.55} />
      <Path
        d="M8 44 Q 14 41 20 44 T 32 44 T 44 44 T 56 44"
        stroke={p.foam}
        strokeWidth={1.2}
        fill="none"
        opacity={0.7}
      />
      {DRAW[name](p)}
      <Circle cx={32} cy={32} r={30} fill="none" stroke={p.ring} strokeWidth={2} />
    </Svg>
  );
}
