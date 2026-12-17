import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isLengthPreserving, normalizeQuery, normalizeVi } from '../normalizeVi.ts';

test('bỏ dấu và chuyển chữ thường', () => {
  assert.equal(normalizeVi('Bí mật quân sự'), 'bi mat quan su');
  assert.equal(normalizeVi('ĐẢNG, Nhà nước'), 'dang, nha nuoc');
  assert.equal(normalizeVi('Ứng xử văn hóa'), 'ung xu van hoa');
  assert.equal(normalizeVi('Tiết lộ bí mật'), 'tiet lo bi mat');
});

test('phủ đủ các nguyên âm có dấu', () => {
  const all = 'àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ';
  assert.match(normalizeVi(all), /^[aeiouyd]+$/);
  assert.match(normalizeVi(all.toUpperCase()), /^[aeiouyd]+$/);
});

test('giữ nguyên độ dài với văn bản NFC, số, ký tự đặc biệt, emoji', () => {
  const samples = [
    'Điều 8. Quy tắc bảo vệ bí mật quân sự',
    '“Bộ đội Cụ Hồ” — 2775/QĐ-BQP (29/5/2026)',
    'Livestream 🚢 check in',
    'İstanbul',
  ];
  for (const s of samples) {
    assert.equal(normalizeVi(s).length, s.length, s);
    assert.ok(isLengthPreserving(s));
  }
});

test('từ khóa dạng tổ hợp (NFD) vẫn khớp', () => {
  const nfd = 'bí mật'.normalize('NFD');
  assert.equal(normalizeQuery(nfd), 'bi mat');
  assert.equal(normalizeQuery('  BÍ   MẬT  '), 'bi mat');
});
