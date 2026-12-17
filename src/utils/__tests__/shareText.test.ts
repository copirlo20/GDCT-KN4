import { test } from 'node:test';
import assert from 'node:assert/strict';

/** Ca chính của mẫu chia sẻ nằm ở snippet.test.ts; đây là ca thiếu nội dung và số hiệu. */
import { buildShareText } from '../shareText.ts';

test('mẫu chia sẻ: không có nội dung và không có số hiệu', () => {
  const text = buildShareText({
    heading: 'Chương I',
    body: null,
    sourceTitle: 'Bài giảng',
    appName: 'GDCT KN4',
  });
  assert.equal(text, 'Chương I\n\n— Trích: Bài giảng\nGDCT KN4');
});
