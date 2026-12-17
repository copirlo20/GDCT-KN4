import Svg, { Defs, LinearGradient, Path, Polygon, Stop } from 'react-native-svg';

/** Ngôi sao 5 cánh tâm (cx, cy), bán kính ngoài r. */
export function starPoints(cx: number, cy: number, r: number): string {
  const inner = r * 0.382;
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : inner;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(' ');
}

/** Lá cờ bay trong khung 120×80 và ngôi sao giữa cờ (dùng chung với tranh minh họa). */
export const FLAG_PATH = 'M4 10 C 32 0, 64 20, 116 6 L 116 70 C 64 84, 32 64, 4 74 Z';
export const FLAG_STAR = starPoints(60, 41, 19);

/** Lá cờ đỏ sao vàng đang tung bay (vẽ lại từ ảnh mẫu, D12). */
export function Flag({ width = 56 }: { width?: number }) {
  const height = (width * 80) / 120;
  return (
    <Svg width={width} height={height} viewBox="0 0 120 80" accessibilityElementsHidden>
      <Defs>
        <LinearGradient id="flagShade" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#000000" stopOpacity="0.12" />
          <Stop offset="0.35" stopColor="#FFFFFF" stopOpacity="0.12" />
          <Stop offset="0.65" stopColor="#000000" stopOpacity="0.1" />
          <Stop offset="1" stopColor="#FFFFFF" stopOpacity="0.1" />
        </LinearGradient>
      </Defs>
      <Path d={FLAG_PATH} fill="#DA251D" />
      <Polygon points={FLAG_STAR} fill="#FFDE00" />
      <Path d={FLAG_PATH} fill="url(#flagShade)" />
    </Svg>
  );
}
