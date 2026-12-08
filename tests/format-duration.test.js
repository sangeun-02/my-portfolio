import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDuration } from '../src/utils/format-duration.js';

test('머문 시간을 HH:MM:SS 로 바꾼다', () => {
  assert.equal(formatDuration(0), '00:00:00');
  assert.equal(formatDuration(12999), '00:00:12');
  assert.equal(formatDuration(134000), '00:02:14');
  assert.equal(formatDuration(3600000), '01:00:00');
  assert.equal(formatDuration(-5), '00:00:00');
});
