import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  findMatches,
  ftsMatchExpression,
  highlightSegments,
  makeSnippet,
  queryTerms,
} from '../snippet.ts';
import { buildShareText } from '../shareText.ts';

test('tách từ khóa, bỏ dấu, bỏ trùng', () => {
  assert.deepEqual(queryTerms('  Bí MẬT, bí mật quân-sự '), ['bi', 'mat', 'quan', 'su']);
  assert.deepEqual(queryTerms('"'), []);
});

test('biểu thức FTS5 tiền tố và thoát dấu nháy', () => {
  assert.equal(ftsMatchExpression(['bi', 'mat']), '"bi"* "mat"*');
});

test('khớp theo đầu từ, không khớp giữa từ', () => {
  const text = 'Đảng, đăng tải và ứng dụng';
  assert.deepEqual(findMatches(text, ['dang']), [
    [0, 4],
    [6, 10],
  ]);
  assert.deepEqual(findMatches('ứng dụng', ['ung']), [[0, 3]]); // "dụng" không bị khớp "ung"
});

test('tô sáng giữ nguyên chữ có dấu', () => {
  const segs = highlightSegments('Bảo vệ bí mật quân sự', ['bi', 'mat']);
  assert.deepEqual(
    segs.filter((s) => s.hit).map((s) => s.text),
    ['bí', 'mật'],
  );
  assert.equal(segs.map((s) => s.text).join(''), 'Bảo vệ bí mật quân sự');
});

test('đoạn trích có dấu ba chấm khi bị cắt', () => {
  const long = `${'Mở đầu dài dòng '.repeat(10)}nội dung bí mật quân sự ${'đoạn sau '.repeat(30)}`;
  const segs = makeSnippet(long, ['bi', 'mat'], 20, 80);
  assert.equal(segs[0]?.text, '…');
  assert.equal(segs[segs.length - 1]?.text, '…');
  assert.ok(segs.some((s) => s.hit && s.text === 'bí'));
});

test('nội dung chia sẻ theo mẫu FR-10.1', () => {
  const text = buildShareText({
    heading: 'Điều 8. Quy tắc bảo vệ bí mật quân sự',
    body: '1. Không đăng tải.\n2. Không **check in**.',
    sourceTitle: 'Quy tắc ứng xử văn hóa trên môi trường số',
    sourceNumber: '2775/QĐ-BQP',
    appName: 'GDCT KN4',
  });
  assert.equal(
    text,
    'Điều 8. Quy tắc bảo vệ bí mật quân sự\n1. Không đăng tải.\n2. Không check in.\n\n— Trích: Quy tắc ứng xử văn hóa trên môi trường số (2775/QĐ-BQP)\nGDCT KN4',
  );
});
