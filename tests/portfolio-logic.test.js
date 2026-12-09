import test from 'node:test';
import assert from 'node:assert/strict';
import { ABOUT_ME_DATA } from '../src/utils/about-me-data.js';
import {
  applyEdits,
  getHomeData,
  getTopSkills,
  groupByCategory,
  sortByLevel,
  summarize,
} from '../src/utils/portfolio-logic.js';

const names = (skills) => skills.map(({ name }) => name);

test('요약은 긴 글에만 ... 을 붙인다', () => {
  assert.equal(summarize('짧은 글'), '짧은 글');
  assert.equal(summarize('가'.repeat(101)), `${'가'.repeat(100)}...`);
});

test('상위 스킬은 대표를 우선하고 원본 순서를 바꾸지 않는다', () => {
  const before = names(ABOUT_ME_DATA.skills);
  assert.deepEqual(names(getTopSkills(ABOUT_ME_DATA.skills)), ['HTML', 'Figma', 'Photoshop', 'Illustrator']);
  sortByLevel(ABOUT_ME_DATA.skills);
  assert.deepEqual(names(ABOUT_ME_DATA.skills), before);
});

test('대표가 모자라면 숙련도 높은 순으로 채운다', () => {
  const skills = [
    { name: 'a', level: 10, isMain: true },
    { name: 'b', level: 90 },
    { name: 'c', level: 50 },
  ];
  assert.deepEqual(names(getTopSkills(skills, 2)), ['b', 'a']);
});

test('카테고리별로 묶는다', () => {
  const groups = groupByCategory(ABOUT_ME_DATA.skills);
  assert.deepEqual(groups.map(([category]) => category), ['Frontend', 'Framework', 'Design']);
});

test('수정분만 덮어쓰고 새 스킬을 붙인다', () => {
  const result = applyEdits(ABOUT_ME_DATA, {
    contents: { 'dev-story': '바꾼 글' },
    skills: { 1: { level: 30 } },
    added: [{ id: 'vue', name: 'Vue.js', level: 50, category: 'Frontend' }],
  });
  assert.equal(result.sections[0].content, '바꾼 글');
  assert.equal(result.sections[1].content, ABOUT_ME_DATA.sections[1].content);
  assert.equal(result.skills[0].level, 30);
  assert.equal(result.skills.at(-1).name, 'Vue.js');
});

test('깨진 저장값은 무시한다', () => {
  for (const edits of [null, 'x', 5, { added: 'x', contents: null }]) {
    assert.deepEqual(applyEdits(ABOUT_ME_DATA, edits), ABOUT_ME_DATA);
  }
});

test('홈 데이터는 비어 있는 글을 뺀다', () => {
  const data = applyEdits(ABOUT_ME_DATA, { contents: { 'dev-story': '  ' } });
  assert.deepEqual(getHomeData(data).content.map(({ id }) => id), ['philosophy']);
});
