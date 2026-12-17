import assert from 'node:assert/strict';
import { test } from 'node:test';

import { documentMetaLine, formatDate, formatTime } from '../format.ts';

test('định dạng ngày dd/mm/yyyy', () => {
  assert.equal(formatDate('2026-05-29'), '29/05/2026');
  assert.equal(formatDate(null), null);
  assert.equal(formatDate('5/2026'), '5/2026');
});

test('dòng thông tin văn bản bỏ trường trống', () => {
  assert.equal(
    documentMetaLine({
      doc_number: '2775/QĐ-BQP',
      issuer: 'Bộ Quốc phòng',
      issued_date: '2026-05-29',
    }),
    '2775/QĐ-BQP · Bộ Quốc phòng · 29/05/2026',
  );
  assert.equal(
    documentMetaLine({ doc_number: null, issuer: 'Quốc hội', issued_date: null }),
    'Quốc hội',
  );
});

test('định dạng thời gian phát m:ss', () => {
  assert.equal(formatTime(0), '0:00');
  assert.equal(formatTime(75.9), '1:15');
  assert.equal(formatTime(605), '10:05');
  assert.equal(formatTime(-1), '0:00');
  assert.equal(formatTime(Number.NaN), '0:00');
});
