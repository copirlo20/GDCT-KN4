import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { HighlightedText } from '@/components/ui/Highlighted';
import { MAX_SCALE_BODY, radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { parseBlocks, type InlineSpan } from '@/utils/markdown-lite';

/** Một đoạn chữ có đậm/nghiêng, tô sáng từ khóa nếu có `terms`. */
function Spans({ spans, terms }: { spans: InlineSpan[]; terms?: string[] }) {
  const { reading } = useTheme();
  return spans.map((span, i) => (
    <Text
      key={i}
      style={[span.bold && reading.bodyBold, !span.bold && span.italic && reading.bodyItalic]}
    >
      <HighlightedText text={span.text} terms={terms} />
    </Text>
  ));
}

/**
 * Hiển thị Markdown rút gọn (docs/05 §3.3). Khoản/điểm thụt treo, giữ nguyên số gốc;
 * gạch đầu dòng dùng "•". Cỡ chữ theo cài đặt người dùng (FR-08).
 */
export function RichText({
  source,
  terms,
  align = 'left',
}: {
  source: string;
  terms?: string[];
  align?: 'left' | 'center';
}) {
  const { reading, colors, fontScale } = useTheme();
  const blocks = useMemo(() => parseBlocks(source), [source]);
  const markerWidth = Math.round(28 * fontScale);
  const text = [reading.body, align === 'center' && styles.center];

  return (
    <View style={styles.blocks}>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'paragraph':
            return (
              <Text key={i} style={text} maxFontSizeMultiplier={MAX_SCALE_BODY} selectable>
                <Spans spans={b.spans} terms={terms} />
              </Text>
            );
          case 'quote':
            return (
              <View
                key={i}
                style={[
                  styles.quote,
                  { borderLeftColor: colors.primary, backgroundColor: colors.surfaceAlt },
                ]}
              >
                <Text
                  style={[text, reading.bodyItalic]}
                  maxFontSizeMultiplier={MAX_SCALE_BODY}
                  selectable
                >
                  <Spans spans={b.spans} terms={terms} />
                </Text>
              </View>
            );
          case 'bullet':
          case 'numbered':
          case 'point': {
            const marker = b.type === 'bullet' ? '•' : b.marker;
            return (
              <View key={i} style={styles.item}>
                <Text
                  style={[
                    reading.body,
                    { minWidth: markerWidth },
                    b.type === 'bullet' && { color: colors.link },
                  ]}
                  maxFontSizeMultiplier={MAX_SCALE_BODY}
                >
                  {marker}
                </Text>
                <Text
                  style={[reading.body, styles.itemText]}
                  maxFontSizeMultiplier={MAX_SCALE_BODY}
                  selectable
                >
                  <Spans spans={b.spans} terms={terms} />
                </Text>
              </View>
            );
          }
        }
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  blocks: { gap: spacing.md },
  center: { textAlign: 'center' },
  quote: {
    borderLeftWidth: 3,
    paddingLeft: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  item: { flexDirection: 'row', gap: spacing.xs },
  itemText: { flex: 1 },
});
