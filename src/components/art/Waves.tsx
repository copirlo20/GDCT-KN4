import Svg, { Path } from 'react-native-svg';

type Variant = 'divider' | 'footer' | 'tile';

/**
 * Sóng biển trang trí (D12). Ba lớp chồng nhau, co giãn theo chiều ngang (preserveAspectRatio="none").
 * Màu truyền vào từ theme để hợp chế độ sáng/tối.
 */
export function Waves({
  variant,
  height,
  dark,
  light,
  foam = '#FFFFFF',
}: {
  variant: Variant;
  height: number;
  dark: string;
  light: string;
  foam?: string;
}) {
  return (
    <Svg
      width="100%"
      height={height}
      viewBox="0 0 400 60"
      preserveAspectRatio="none"
      accessibilityElementsHidden
    >
      {variant === 'divider' ? (
        <>
          <Path
            d="M0 34 C 70 14, 130 50, 200 30 S 330 10, 400 28 L 400 60 L 0 60 Z"
            fill={light}
            opacity={0.55}
          />
          <Path
            d="M0 42 C 80 24, 150 58, 230 38 S 350 26, 400 40 L 400 60 L 0 60 Z"
            fill={dark}
            opacity={0.85}
          />
          <Path
            d="M0 40 C 80 22, 150 56, 230 36 S 350 24, 400 38"
            stroke={foam}
            strokeWidth={2}
            fill="none"
            opacity={0.8}
          />
        </>
      ) : variant === 'footer' ? (
        <>
          <Path
            d="M0 22 C 50 4, 90 36, 150 18 S 260 0, 310 20 S 380 30, 400 14 L 400 60 L 0 60 Z"
            fill={light}
          />
          <Path d="M0 34 C 60 18, 110 48, 180 30 S 300 14, 400 32 L 400 60 L 0 60 Z" fill={dark} />
          <Path
            d="M0 32 C 60 16, 110 46, 180 28 S 300 12, 400 30"
            stroke={foam}
            strokeWidth={2.5}
            fill="none"
            opacity={0.9}
          />
          <Path
            d="M0 48 C 70 38, 140 58, 220 46 S 340 40, 400 50 L 400 60 L 0 60 Z"
            fill={dark}
            opacity={0.7}
          />
        </>
      ) : (
        <>
          <Path
            d="M0 36 C 60 24, 120 50, 200 36 S 340 24, 400 38 L 400 60 L 0 60 Z"
            fill={light}
            opacity={0.5}
          />
          <Path
            d="M0 46 C 70 34, 140 58, 220 46 S 350 36, 400 48 L 400 60 L 0 60 Z"
            fill={dark}
            opacity={0.75}
          />
        </>
      )}
    </Svg>
  );
}
