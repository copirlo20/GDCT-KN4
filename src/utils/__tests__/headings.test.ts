import assert from 'node:assert/strict';
import { test } from 'node:test';

import { articleLabel, nodeHeading, shortLabel, songHeading } from '../headings.ts';

test('tiêu đề đầy đủ của nút', () => {
  assert.equal(nodeHeading({ label: 'Điều 8.', title: 'Bảo vệ bí mật' }), 'Điều 8. Bảo vệ bí mật');
  assert.equal(nodeHeading({ label: 'a)', title: 'Cấp dưới' }), 'a) Cấp dưới');
  assert.equal(nodeHeading({ label: 'Chương II', title: 'NỘI DUNG' }), 'Chương II — NỘI DUNG');
  assert.equal(nodeHeading({ label: null, title: 'Lời nói đầu' }), 'Lời nói đầu');
  assert.equal(nodeHeading({ label: 'Điều 9.', title: null }), 'Điều 9.');
  assert.equal(nodeHeading({ label: null, title: null }), '');
});

test('nhãn gọn chỉ bỏ dấu chấm cuối', () => {
  assert.equal(shortLabel('Điều 8.'), 'Điều 8');
  assert.equal(shortLabel('Chương II'), 'Chương II');
  assert.equal(shortLabel('a)'), 'a)');
  assert.equal(articleLabel({ kind: 'article', label: 'Điều 8.' }), 'Điều 8');
  assert.equal(articleLabel({ kind: 'chapter', label: 'Chương II' }), null);
  assert.equal(articleLabel({ kind: 'article', label: null }), null);
});

test('tên bài kèm số thứ tự', () => {
  assert.equal(songHeading({ number: 1, title: 'Tiến quân ca' }), '1. Tiến quân ca');
});
