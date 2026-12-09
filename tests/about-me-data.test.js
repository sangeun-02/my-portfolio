import test from 'node:test';
import assert from 'node:assert/strict';
import { ABOUT_ME_DATA, getHomeSections } from '../src/utils/about-me-data.js';

test('홈에는 showInHome 인 글만 순서대로 보여준다', () => {
  const ids = getHomeSections(ABOUT_ME_DATA.sections).map(({ id }) => id);
  assert.deepEqual(ids, ['dev-story', 'philosophy']);
});

test('모든 글은 showInHome 을 가진다', () => {
  ABOUT_ME_DATA.sections.forEach(({ showInHome }) => assert.equal(typeof showInHome, 'boolean'));
});
