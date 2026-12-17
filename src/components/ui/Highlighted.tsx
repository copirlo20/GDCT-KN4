import { Fragment } from 'react';
import { Text } from 'react-native';

import { useTheme } from '@/theme/useTheme';
import { highlightSegments, type Segment } from '@/utils/snippet';

/** Các đoạn chữ; đoạn khớp từ khóa có nền vàng (FR-06.4). Đặt bên trong một `<Text>`. */
export function HighlightedSegments({ segments }: { segments: Segment[] }) {
  const { colors } = useTheme();
  const hitStyle = { backgroundColor: colors.highlight, color: colors.text };
  return segments.map((seg, i) =>
    seg.hit ? (
      <Text key={i} style={hitStyle}>
        {seg.text}
      </Text>
    ) : (
      <Fragment key={i}>{seg.text}</Fragment>
    ),
  );
}

/** Chuỗi `text` có tô sáng `terms`; không có từ khóa thì giữ nguyên. Đặt bên trong một `<Text>`. */
export function HighlightedText({ text, terms }: { text: string; terms?: string[] }) {
  if (!terms?.length) return text;
  return <HighlightedSegments segments={highlightSegments(text, terms)} />;
}
