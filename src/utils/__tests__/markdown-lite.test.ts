import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findUnsupportedSyntax, parseBlocks, parseInline, toPlainText } from '../markdown-lite.ts';

test('nhận diện các loại khối', () => {
  const blocks = parseBlocks(
    [
      'Đoạn mở đầu.',
      '',
      '1. Khoản một;',
      '2. Khoản hai:',
      'a) Điểm a;',
      '- Gạch đầu dòng',
      '> Ghi chú',
    ].join('\n'),
  );
  assert.deepEqual(
    blocks.map((b) => b.type),
    ['paragraph', 'numbered', 'numbered', 'point', 'bullet', 'quote'],
  );
  const second = blocks[2];
  assert.ok(second && second.type === 'numbered');
  assert.equal(second.marker, '2.');
});

test('giữ xuống dòng trong đoạn (lời bài hát)', () => {
  const blocks = parseBlocks('Dòng một\nDòng hai\n\nKhổ hai');
  assert.equal(blocks.length, 2);
  const first = blocks[0];
  assert.ok(first && first.type === 'paragraph');
  assert.equal(first.spans[0]?.text, 'Dòng một\nDòng hai');
});

test('không tự đánh lại số khoản', () => {
  const blocks = parseBlocks('3. Ba\n7. Bảy');
  assert.deepEqual(
    blocks.map((b) => (b.type === 'numbered' ? b.marker : '')),
    ['3.', '7.'],
  );
});

test('inline đậm và nghiêng', () => {
  assert.deepEqual(parseInline('Rất **quan trọng** và *cần* nhớ'), [
    { text: 'Rất ' },
    { text: 'quan trọng', bold: true },
    { text: ' và ' },
    { text: 'cần', italic: true },
    { text: ' nhớ' },
  ]);
});

test('số năm, số hiệu không bị coi là khoản', () => {
  const blocks = parseBlocks('2775/QĐ-BQP ngày 29/5/2026.');
  assert.equal(blocks[0]?.type, 'paragraph');
});

test('văn bản thuần', () => {
  assert.equal(toPlainText('Mở đầu **đậm**\n\n1. Một\n- Hai'), 'Mở đầu đậm\n1. Một\n- Hai');
});

test('phát hiện cú pháp không hỗ trợ', () => {
  const problems = findUnsupportedSyntax('ok\n## tiêu đề\n| a | b |\n![x](y.png)\n<b>x</b>');
  assert.equal(problems.length, 4);
  assert.deepEqual(findUnsupportedSyntax('Điều 8 (check in) [ghi chú]'), []);
});
