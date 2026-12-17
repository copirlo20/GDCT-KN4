/** Nội dung chia sẻ theo mẫu FR-10.1. Không phụ thuộc React Native — test bằng node:test. */
import { toPlainText } from './markdown-lite.ts';

export function buildShareText(input: {
  heading: string;
  body: string | null;
  sourceTitle: string;
  sourceNumber?: string | null;
  appName: string;
}): string {
  const source = input.sourceNumber
    ? `${input.sourceTitle} (${input.sourceNumber})`
    : input.sourceTitle;
  const parts = [input.heading];
  if (input.body) parts.push(toPlainText(input.body));
  return `${parts.join('\n')}\n\n— Trích: ${source}\n${input.appName}`;
}
