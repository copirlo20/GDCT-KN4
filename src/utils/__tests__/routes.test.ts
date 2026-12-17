import assert from 'node:assert/strict';
import { test } from 'node:test';

import { documentHref, nodeHref, songHref, targetHref } from '../routes.ts';

test('đường dẫn màn hình', () => {
  assert.equal(documentHref('decision-2775'), '/document/decision-2775');
  assert.equal(nodeHref('decision-2775/article-08'), '/node/decision-2775/article-08');
  assert.equal(songHref('song-01'), '/song/song-01');
});

test('từ khóa tìm kiếm được mã hóa vào ?q=', () => {
  assert.equal(songHref('song-01', 'bí mật'), '/song/song-01?q=b%C3%AD%20m%E1%BA%ADt');
  assert.equal(targetHref('node', 'a/b', 'x&y'), '/node/a/b?q=x%26y');
  assert.equal(targetHref('song', 'song-02', ''), '/song/song-02');
});
