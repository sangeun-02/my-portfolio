import test from 'node:test';
import assert from 'node:assert/strict';
import { getCircle, getPlacement, getScene } from '../src/utils/showcase-scenes.js';

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-6, `${actual} !== ${expected}`);
const phone = getScene({ title: 'easyvices' }).devices[0];

test('조립 전에는 기기가 원 가운데에 작게 숨어 있다', () => {
  const start = getPlacement(phone, 0, 1.6);
  const circle = getCircle(0, 1.6);
  assert.equal(start.alpha, 0);
  close(start.x, circle.x);
  close(start.y, circle.y);
  assert.ok(start.scale < 0.5);
});

test('조립이 끝나면 화면 비율에 맞는 제자리에 놓인다', () => {
  const wide = getPlacement(phone, 1, 1.6);
  close(wide.x, phone.wide.x);
  close(wide.rotate, phone.wide.r);
  close(wide.scale, 1);
  assert.equal(wide.alpha, 1);
  close(getPlacement(phone, 1, 0.8).x, phone.tall.x);
});

test('원은 조립하면서 커진다', () => {
  assert.ok(getCircle(1, 1.6).radius > getCircle(0, 1.6).radius * 4);
});

test('장면이 없는 프로젝트는 브라우저 창 하나로 보여준다', () => {
  const scene = getScene({ title: '새 프로젝트' });
  assert.deepEqual(scene.devices.map((device) => device.kind), ['browser']);
  assert.equal(scene.devices[0].shot, null);
});

/** 기기(몸체, 기울기 포함)가 차지하는 가장 왼쪽과 오른쪽. 화면 너비에 대한 비율입니다. */
function getSpan(device, aspect) {
  const { x, size, rotate } = getPlacement(device, 1, aspect);
  const width = device.kind === 'phone' ? (size * 390 * 1.07) / 844 : Math.min(size * aspect, 0.95);
  const height = device.kind === 'phone' ? size * 1.03 : width * (9 / 16 + 0.045);
  const angle = (Math.abs(rotate) * Math.PI) / 180;
  const half = (width * Math.cos(angle) + height * Math.sin(angle)) / 2 / aspect;
  return { left: x - half, right: x + half };
}

test('가로 화면에서 기기와 원은 왼쪽 글자 구역(45%)을 침범하지 않는다', () => {
  for (const aspect of [1.45, 1.6, 1.78, 2.1, 2.4]) {
    for (const title of ['ps-station', 'easyvices', '새 프로젝트']) {
      for (const device of getScene({ title }).devices) {
        const { left, right } = getSpan(device, aspect);
        assert.ok(left >= 0.45, `${title} ${aspect}: left ${left.toFixed(3)}`);
        assert.ok(right <= 1.01, `${title} ${aspect}: right ${right.toFixed(3)}`);
      }
    }
    const circle = getCircle(1, aspect);
    assert.ok(circle.x - circle.radius / aspect >= 0.43, `circle ${aspect}`);
  }
});
