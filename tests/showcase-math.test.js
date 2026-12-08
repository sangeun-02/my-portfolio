import test from 'node:test';
import assert from 'node:assert/strict';
import { getSegment, getTransition } from '../src/utils/showcase-math.js';

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

test('핀 진행률을 전환 구간으로 나눈다', () => {
  assert.deepEqual(getSegment(0, 2), { index: 0, nextIndex: 1, p: 0 });
  assert.deepEqual(getSegment(1, 2), { index: 1, nextIndex: 1, p: 0 });
  assert.deepEqual(getSegment(0.5, 4), { index: 1, nextIndex: 2, p: 0.5 });
  assert.deepEqual(getSegment(0, 1), { index: 0, nextIndex: 0, p: 0 });
});

test('전환의 시작과 끝 값', () => {
  const start = getTransition(0, 1, 1000);
  assert.equal(start.leaving.scale, 1);
  assert.equal(start.entering.scale, 0.5);
  near(start.entering.y, 1100);
  near(start.entering.rotate, 0.16);
  near(start.entering.imageY, 180);
  const end = getTransition(1, 1, 1000);
  assert.equal(end.leaving.scale, 0.5);
  near(end.leaving.y, -1100);
  near(end.leaving.rotate, -0.16);
  near(end.leaving.imageY, -180);
  near(end.entering.y, 0);
});

test('첫 전환에만 흔들림을 더한다', () => {
  near(getTransition(0.5, 0, 1000).leaving.rotate, -0.08 + 0.02);
  near(getTransition(0.5, 1, 1000).leaving.rotate, -0.08);
});
