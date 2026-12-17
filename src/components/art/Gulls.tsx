import Svg, { Path } from 'react-native-svg';

/** Hai chú hải âu (D12). */
export function Gulls({
  width = 64,
  color = '#FFFFFF',
  shade = '#5A6B85',
}: {
  width?: number;
  color?: string;
  shade?: string;
}) {
  const height = (width * 28) / 80;
  return (
    <Svg width={width} height={height} viewBox="0 0 80 28" accessibilityElementsHidden>
      <Path
        d="M4 14 Q 12 4, 20 12 Q 28 4, 36 12 Q 28 9, 20 16 Q 12 9, 4 14 Z"
        fill={color}
        stroke={shade}
        strokeWidth={0.8}
      />
      <Path
        d="M46 8 Q 53 0, 60 6 Q 67 0, 75 5 Q 67 4, 60 10 Q 53 4, 46 8 Z"
        fill={color}
        stroke={shade}
        strokeWidth={0.8}
      />
    </Svg>
  );
}
