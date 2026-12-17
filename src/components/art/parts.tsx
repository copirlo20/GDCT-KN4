import { Circle, Ellipse, G, Line, Path, Polygon, Rect } from 'react-native-svg';

import { FLAG_PATH, FLAG_STAR, starPoints } from './Flag';
import type { ArtPalette } from './palette';

/** Các chi tiết vẽ dùng chung cho tranh minh họa (D35). Toạ độ cục bộ, gốc ở mặt nước/chân. */

type At = { p: ArtPalette; x: number; y: number; s?: number };

const tf = (x: number, y: number, s = 1) => `translate(${x} ${y}) scale(${s})`;

/** Cờ đỏ sao vàng trên cột, chân cột tại (x, y), cao h. */
export function FlagPole({ p, x, y, s = 1, h = 40 }: At & { h?: number }) {
  return (
    <G transform={tf(x, y, s)}>
      <Line x1={0} y1={0} x2={0} y2={-h} stroke={p.mast} strokeWidth={1.6} />
      <Circle cx={0} cy={-h - 1} r={1.6} fill={p.gold} />
      <G transform={`translate(0 ${-h}) scale(0.25)`}>
        <Path d={FLAG_PATH} fill={p.red} />
        <Polygon points={FLAG_STAR} fill={p.gold} />
      </G>
    </G>
  );
}

/** Tàu kiểm ngư: mũi bên trái, dài ~140, mặt nước y = 0. */
export function Ship({ p, x, y, s = 1 }: At) {
  return (
    <G transform={tf(x, y, s)}>
      <Path d="M-6 1 Q 6 -5 16 1" stroke={p.foam} strokeWidth={1.6} fill="none" />
      <Path d="M0 -20 L 12 -20 L 16 -16 L 136 -16 L 132 0 L 14 0 Q 6 -8 0 -20 Z" fill={p.hull} />
      <Path d="M8 -5 L 133 -5 L 132 0 L 14 0 Z" fill={p.red} />
      <Path d="M30 -16 L 44 -16 L 36 -5 L 22 -5 Z" fill={p.stripe} />
      <Path d="M47 -16 L 52 -16 L 44 -5 L 39 -5 Z" fill={p.red} />
      <Rect x={16} y={-17.5} width={120} height={1.5} fill={p.hullShade} />
      <Path
        d="M50 -16 L 50 -30 L 110 -30 L 116 -16 Z"
        fill={p.hull}
        stroke={p.hullShade}
        strokeWidth={0.8}
      />
      <Path
        d="M58 -30 L 60 -40 L 96 -40 L 98 -30 Z"
        fill={p.hull}
        stroke={p.hullShade}
        strokeWidth={0.8}
      />
      {[63, 70, 77, 84, 91].map((wx) => (
        <Rect key={wx} x={wx - 1} y={-37.5} width={5} height={4} rx={0.8} fill={p.window} />
      ))}
      {[60, 69, 78, 87, 96, 105].map((cx) => (
        <Circle key={cx} cx={cx} cy={-23} r={1.6} fill={p.window} />
      ))}
      <Line x1={78} y1={-40} x2={78} y2={-62} stroke={p.mast} strokeWidth={1.6} />
      <Line x1={71} y1={-55} x2={85} y2={-55} stroke={p.mast} strokeWidth={1.4} />
      <Rect x={72} y={-49} width={12} height={2.4} rx={1} fill={p.mast} />
      <FlagPole p={p} x={132} y={-16} h={36} s={0.55} />
    </G>
  );
}

/** Ngọn hải đăng trên mỏm đá, chân tại (x, y), cao ~74. */
export function Lighthouse({ p, x, y, s = 1, beams = true }: At & { beams?: boolean }) {
  const half = (yy: number) => 9 - (3 * -yy) / 56;
  const band = (y1: number, y2: number) =>
    `${-half(y1)},${y1} ${half(y1)},${y1} ${half(y2)},${y2} ${-half(y2)},${y2}`;
  return (
    <G transform={tf(x, y, s)}>
      {beams ? (
        <>
          <Polygon points="0,-62 -70,-80 -70,-46" fill={p.lamp} opacity={0.28} />
          <Polygon points="0,-62 70,-80 70,-46" fill={p.lamp} opacity={0.28} />
        </>
      ) : null}
      <Path d="M-9 0 L -6 -56 L 6 -56 L 9 0 Z" fill={p.stone} />
      <Polygon points={band(-12, -22)} fill={p.red} />
      <Polygon points={band(-32, -42)} fill={p.red} />
      <Rect x={-2} y={-8} width={4} height={8} rx={1} fill={p.window} />
      <Rect x={-9} y={-59} width={18} height={3} rx={1} fill={p.mast} />
      <Rect x={-5} y={-66} width={10} height={7} fill={p.lamp} />
      <Line x1={0} y1={-66} x2={0} y2={-59} stroke={p.mast} strokeWidth={0.8} />
      <Path d="M-7 -66 L 0 -74 L 7 -66 Z" fill={p.red} />
      <Path d="M-26 4 Q -18 -6 -8 -2 Q 2 -8 12 -2 Q 22 -6 30 4 Z" fill={p.rock} />
    </G>
  );
}

/** Cây dừa, gốc tại (x, y), nghiêng theo lean. */
export function Palm({ p, x, y, s = 1, lean = 1 }: At & { lean?: 1 | -1 }) {
  const tx = 4 * lean;
  return (
    <G transform={tf(x, y, s)}>
      <Path
        d={`M0 0 Q ${tx * 1.5} -14 ${tx} -28`}
        stroke={p.trunk}
        strokeWidth={2.6}
        fill="none"
        strokeLinecap="round"
      />
      <G transform={`translate(${tx} -28)`}>
        <Path d="M0 0 Q -10 -8 -20 -2 Q -10 -4 0 0 Z" fill={p.leaf} />
        <Path d="M0 0 Q 10 -8 20 -2 Q 10 -4 0 0 Z" fill={p.leaf} />
        <Path d="M0 0 Q -6 -12 -14 -12 Q -6 -8 0 0 Z" fill={p.green} />
        <Path d="M0 0 Q 6 -12 14 -12 Q 6 -8 0 0 Z" fill={p.green} />
        <Path d="M0 0 Q -14 2 -16 10 Q -10 2 0 0 Z" fill={p.leaf} />
        <Path d="M0 0 Q 14 2 16 10 Q 10 2 0 0 Z" fill={p.leaf} />
        <Circle cx={0} cy={1} r={1.8} fill={p.trunk} />
      </G>
    </G>
  );
}

/** Đảo cát có cỏ, tâm (x, y), rộng w, cao h. */
export function Island({
  p,
  x,
  y,
  w,
  h,
}: {
  p: ArtPalette;
  x: number;
  y: number;
  w: number;
  h: number;
}) {
  return (
    <G transform={tf(x, y)}>
      <Path
        d={`M${-w / 2} 2 Q ${-w / 4} ${-h} 0 ${-h} Q ${w / 4} ${-h} ${w / 2} 2 Z`}
        fill={p.sand}
      />
      <Path
        d={`M${-w / 3} ${-h * 0.45} Q ${-w / 6} ${-h * 1.05} 0 ${-h * 1.02} Q ${w / 6} ${-h * 1.05} ${w / 3} ${-h * 0.45} Q 0 ${-h * 0.75} ${-w / 3} ${-h * 0.45} Z`}
        fill={p.green}
      />
    </G>
  );
}

/** Bia chủ quyền, chân tại (x, y). */
export function Stele({ p, x, y, s = 1 }: At) {
  return (
    <G transform={tf(x, y, s)}>
      <Rect
        x={-9}
        y={-3}
        width={18}
        height={3}
        fill={p.stone}
        stroke={p.hullShade}
        strokeWidth={0.6}
      />
      <Path
        d="M-6 -3 L -6 -20 L 0 -25 L 6 -20 L 6 -3 Z"
        fill={p.stone}
        stroke={p.hullShade}
        strokeWidth={0.6}
      />
      <Polygon points={starPoints(0, -16, 3.2)} fill={p.red} />
      <Line x1={-3.5} y1={-10} x2={3.5} y2={-10} stroke={p.hullShade} strokeWidth={0.8} />
      <Line x1={-3.5} y1={-7} x2={3.5} y2={-7} stroke={p.hullShade} strokeWidth={0.8} />
    </G>
  );
}

/** Hải âu bay (nét). */
export function Gull({ p, x, y, s = 1 }: At) {
  return (
    <Path
      d={`M${x} ${y} q ${4 * s} ${-5 * s} ${8 * s} ${-1 * s} q ${4 * s} ${-4 * s} ${8 * s} ${1 * s}`}
      stroke={p.gull}
      strokeWidth={1.4}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** Nốt nhạc móc đơn, đầu nốt tại (x, y). */
export function Note({ p, x, y, s = 1, double = false }: At & { double?: boolean }) {
  return (
    <G transform={tf(x, y, s)}>
      {double ? (
        <>
          <Ellipse cx={0} cy={0} rx={4.2} ry={3} fill={p.note} transform="rotate(-20)" />
          <Ellipse cx={14} cy={-3} rx={4.2} ry={3} fill={p.note} transform="rotate(-20 14 -3)" />
          <Path d="M3.6 -1 V -18 L 17.6 -21 V -4" stroke={p.note} strokeWidth={1.6} fill="none" />
          <Path d="M3.6 -18 L 17.6 -21 L 17.6 -17 L 3.6 -14 Z" fill={p.note} />
        </>
      ) : (
        <>
          <Ellipse cx={0} cy={0} rx={4.2} ry={3} fill={p.note} transform="rotate(-20)" />
          <Path d="M3.6 -1 V -18 Q 10 -14 10 -7" stroke={p.note} strokeWidth={1.6} fill="none" />
        </>
      )}
    </G>
  );
}

/** Mây trắng, tâm (x, y). */
export function Cloud({ p, x, y, s = 1 }: At) {
  return (
    <G transform={tf(x, y, s)} opacity={0.85}>
      <Ellipse cx={0} cy={0} rx={16} ry={6} fill={p.cloud} />
      <Ellipse cx={-6} cy={-4} rx={8} ry={6} fill={p.cloud} />
      <Ellipse cx={5} cy={-6} rx={9} ry={7} fill={p.cloud} />
    </G>
  );
}
