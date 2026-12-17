import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Line,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
} from 'react-native-svg';

import { radius } from '@/theme/tokens';

import { starPoints } from './Flag';
import { useArtPalette, useSvgId, type ArtPalette } from './palette';
import { Cloud, FlagPole, Gull, Island, Lighthouse, Note, Palm, Ship, Stele } from './parts';

/** Tranh minh họa ngang 3:1 (D35). Vẽ trong viewBox 360×120, mặt biển từ y = 80. */
export type SceneName = 'island' | 'radar' | 'lighthouse' | 'patrol' | 'library' | 'music';

function Backdrop({ p, id, sun }: { p: ArtPalette; id: string; sun: [number, number] }) {
  return (
    <>
      <Defs>
        <LinearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={p.skyTop} />
          <Stop offset="1" stopColor={p.skyBottom} />
        </LinearGradient>
        <LinearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={p.sea} />
          <Stop offset="1" stopColor={p.seaDeep} />
        </LinearGradient>
      </Defs>
      <Rect x={0} y={0} width={360} height={82} fill={`url(#${id}s)`} />
      <Circle cx={sun[0]} cy={sun[1]} r={22} fill={p.sunHalo} opacity={0.5} />
      <Circle cx={sun[0]} cy={sun[1]} r={13} fill={p.sun} />
      <Rect x={0} y={80} width={360} height={40} fill={`url(#${id}w)`} />
    </>
  );
}

function FrontWaves({ p }: { p: ArtPalette }) {
  return (
    <>
      <Path
        d="M0 97 Q 30 93 60 97 T 120 97 T 180 97 T 240 97 T 300 97 T 360 97"
        stroke={p.foam}
        strokeWidth={1.2}
        fill="none"
        opacity={0.45}
      />
      <Path
        d="M-20 108 Q 15 104 50 108 T 120 108 T 190 108 T 260 108 T 330 108 T 400 108"
        stroke={p.foam}
        strokeWidth={1.2}
        fill="none"
        opacity={0.35}
      />
      <Path
        d="M0 115 Q 45 108 90 115 T 180 115 T 270 115 T 360 115 V 120 H 0 Z"
        fill={p.seaDeep}
        opacity={0.45}
      />
    </>
  );
}

function arc(cx: number, cy: number, r: number, side: 1 | -1) {
  const a = (40 * Math.PI) / 180;
  const x = cx + side * r * Math.cos(a);
  return `M${x.toFixed(1)} ${(cy - r * Math.sin(a)).toFixed(1)} A ${r} ${r} 0 0 ${side === 1 ? 1 : 0} ${x.toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
}

const NET_NODES: [number, number][] = [
  [228, 22],
  [262, 12],
  [298, 26],
  [334, 14],
  [276, 46],
  [322, 48],
];
const NET_LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [1, 4],
  [2, 4],
  [2, 5],
  [3, 5],
  [4, 5],
];

const SCENES: Record<SceneName, { sun: [number, number]; draw: (p: ArtPalette) => ReactNode }> = {
  /** Đảo tiền tiêu: cờ, bia chủ quyền, rặng dừa, tàu tuần tra. */
  island: {
    sun: [304, 28],
    draw: (p) => (
      <>
        <Cloud p={p} x={64} y={26} />
        <Cloud p={p} x={214} y={22} s={0.8} />
        <Ship p={p} x={226} y={88} s={0.7} />
        <Island p={p} x={128} y={86} w={210} h={18} />
        <Palm p={p} x={60} y={78} lean={-1} />
        <Palm p={p} x={78} y={75} s={0.85} />
        <Palm p={p} x={190} y={77} s={0.9} />
        <Stele p={p} x={112} y={70} />
        <FlagPole p={p} x={146} y={70} h={46} />
        <Gull p={p} x={30} y={40} />
        <Gull p={p} x={48} y={32} s={0.8} />
        <Gull p={p} x={262} y={44} s={0.9} />
      </>
    ),
  },
  /** Môi trường số: tàu phát sóng, mạng kết nối trên trời. */
  radar: {
    sun: [48, 28],
    draw: (p) => {
      const cx = 120 + 78 * 1.05;
      const cy = 88 - 55 * 1.05;
      return (
        <>
          {NET_LINKS.map(([a, b]) => {
            const [x1, y1] = NET_NODES[a] ?? [0, 0];
            const [x2, y2] = NET_NODES[b] ?? [0, 0];
            return (
              <Line
                key={`${a}-${b}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={p.net}
                strokeWidth={1}
                opacity={0.55}
              />
            );
          })}
          {NET_NODES.map(([x, y]) => (
            <Circle key={`${x}`} cx={x} cy={y} r={3} fill={p.net} />
          ))}
          {[9, 16, 23].map((r) => (
            <Path
              key={r}
              d={arc(cx, cy, r, 1)}
              stroke={p.net}
              strokeWidth={1.6}
              fill="none"
              opacity={0.85 - r / 40}
              strokeLinecap="round"
            />
          ))}
          {[9, 16].map((r) => (
            <Path
              key={-r}
              d={arc(cx, cy, r, -1)}
              stroke={p.net}
              strokeWidth={1.6}
              fill="none"
              opacity={0.85 - r / 40}
              strokeLinecap="round"
            />
          ))}
          <Island p={p} x={40} y={84} w={70} h={7} />
          <Ship p={p} x={120} y={90} s={1.05} />
          <Gull p={p} x={86} y={36} s={0.8} />
        </>
      );
    },
  },
  /** Hải đăng soi đường, tàu xa. */
  lighthouse: {
    sun: [300, 26],
    draw: (p) => (
      <>
        <Cloud p={p} x={176} y={24} />
        <Cloud p={p} x={252} y={40} s={0.7} />
        <Island p={p} x={300} y={83} w={70} h={6} />
        <Ship p={p} x={170} y={90} s={0.6} />
        <Lighthouse p={p} x={70} y={88} />
        <Gull p={p} x={128} y={40} />
        <Gull p={p} x={146} y={33} s={0.8} />
      </>
    ),
  },
  /** Đội hình tuần tra trên biển. */
  patrol: {
    sun: [306, 28],
    draw: (p) => (
      <>
        <Cloud p={p} x={70} y={24} s={0.9} />
        <Cloud p={p} x={232} y={30} s={0.7} />
        <Ship p={p} x={214} y={84} s={0.5} />
        <Ship p={p} x={36} y={94} s={0.95} />
        <Gull p={p} x={250} y={46} />
        <Gull p={p} x={268} y={40} s={0.8} />
      </>
    ),
  },
  /** Tủ sách: sách pháp luật trên giá, hải đăng phía xa. */
  library: {
    sun: [60, 26],
    draw: (p) => (
      <>
        <Cloud p={p} x={160} y={22} s={0.8} />
        <Lighthouse p={p} x={318} y={86} s={0.5} />
        <Gull p={p} x={250} y={34} />
        <Rect x={34} y={102} width={210} height={6} rx={2} fill={p.shelf} />
        <Rect x={42} y={108} width={6} height={12} fill={p.shelf} />
        <Rect x={230} y={108} width={6} height={12} fill={p.shelf} />
        {(
          [
            [52, 16, 54, p.bookBlue],
            [69, 14, 48, p.bookRed],
            [84, 19, 60, p.bookGreen],
            [104, 15, 52, p.bookBlue],
          ] as const
        ).map(([x, w, h, fill]) => (
          <Rect key={x} x={x} y={102 - h} width={w} height={h} rx={1.5} fill={fill} />
        ))}
        {[52, 69, 84, 104].map((x, i) => {
          const w = [16, 14, 19, 15][i] ?? 15;
          const h = [54, 48, 60, 52][i] ?? 50;
          return (
            <Path
              key={`b${x}`}
              d={`M${x + 2} ${108 - h} h ${w - 4} M${x + 2} ${111 - h} h ${w - 4} M${x + 2} 96 h ${w - 4}`}
              stroke={p.gold}
              strokeWidth={1.2}
            />
          );
        })}
        <Polygon points={starPoints(93.5, 66, 5)} fill={p.gold} />
        <Path
          d="M121 102 L 132 52 L 146 55 L 136 102 Z"
          fill={p.bookRed}
          stroke={p.seaDeep}
          strokeWidth={0.4}
        />
        <Path
          d="M152 102 Q 170 92 190 98 Q 210 92 228 102 Z"
          fill={p.page}
          stroke={p.hullShade}
          strokeWidth={0.8}
        />
        <Path d="M190 98 V 102" stroke={p.hullShade} strokeWidth={0.8} />
        <Path
          d="M160 98 Q 172 93 184 96 M196 96 Q 208 93 220 98"
          stroke={p.hullShade}
          strokeWidth={0.6}
          fill="none"
        />
        <FlagPole p={p} x={238} y={102} h={44} s={0.9} />
      </>
    ),
  },
  /** Bài hát: tàu căng cờ giữa biển, nốt nhạc bay. */
  music: {
    sun: [56, 26],
    draw: (p) => (
      <>
        <Cloud p={p} x={142} y={20} s={0.7} />
        <Ship p={p} x={186} y={90} s={0.85} />
        <Note p={p} x={52} y={70} />
        <Note p={p} x={92} y={54} s={0.9} double />
        <Note p={p} x={146} y={44} s={0.8} />
        <Note p={p} x={298} y={44} s={0.9} double />
        <Note p={p} x={336} y={66} s={0.75} />
        <Gull p={p} x={254} y={26} />
      </>
    ),
  },
};

/** Băng tranh 3:1 bo góc, trang trí (ẩn với trình đọc màn hình). */
export function SceneBanner({
  scene,
  maxHeight = 160,
  rounded = true,
  style,
}: {
  scene: SceneName;
  maxHeight?: number;
  rounded?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const p = useArtPalette();
  const id = useSvgId();
  const def = SCENES[scene];
  return (
    // Vỏ ngoài nhận margin/style; lõi có width 100% để aspectRatio tính từ bề rộng
    // đã biết (aspectRatio + alignSelf stretch cho bề rộng sai trong FlatList header).
    <View
      style={[{ alignSelf: 'stretch' }, style]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View
        style={{
          width: '100%',
          aspectRatio: 3,
          maxHeight,
          overflow: 'hidden',
          borderRadius: rounded ? radius.md : 0,
        }}
      >
        <Svg width="100%" height="100%" viewBox="0 0 360 120" preserveAspectRatio="xMidYMid slice">
          <Backdrop p={p} id={id} sun={def.sun} />
          {def.draw(p)}
          <FrontWaves p={p} />
        </Svg>
      </View>
    </View>
  );
}
