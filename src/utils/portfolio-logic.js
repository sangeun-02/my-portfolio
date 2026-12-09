import { getHomeSections } from './about-me-data.js';

/** 글이 max 자를 넘을 때만 잘라서 ... 을 붙입니다. */
export const summarize = (text, max = 100) => (text.length > max ? `${text.slice(0, max)}...` : text);

/** 숙련도 높은 순. 원본 배열은 그대로 둡니다. */
export const sortByLevel = (skills) => [...skills].sort((a, b) => b.level - a.level);

/** 대표(isMain) 스킬을 먼저, 모자라면 나머지를 숙련도 순으로 채워 count 개를 고릅니다. */
export const getTopSkills = (skills, count = 4) => {
  const sorted = sortByLevel(skills);
  const picked = [...sorted.filter((s) => s.isMain), ...sorted.filter((s) => !s.isMain)].slice(0, count);

  return sortByLevel(picked);
};

/** [[카테고리, 스킬 목록]] 형태로, 처음 나온 순서대로 묶습니다. */
export const groupByCategory = (skills) => {
  const groups = new Map();
  skills.forEach((skill) => {
    groups.set(skill.category, [...(groups.get(skill.category) ?? []), skill]);
  });

  return [...groups];
};

/** 기본 데이터에 저장된 수정분 { contents, skills, added } 를 덮어씁니다. */
export const applyEdits = (base, edits) => {
  const contents = edits?.contents ?? {};
  const patches = edits?.skills ?? {};
  const added = Array.isArray(edits?.added) ? edits.added : [];
  const known = new Set(base.skills.map((s) => s.name));
  const skills = [...base.skills, ...added.filter((s) => s?.name && !known.has(s.name))];

  return {
    ...base,
    sections: base.sections.map((section) =>
      typeof contents[section.id] === 'string' ? { ...section, content: contents[section.id] } : section,
    ),
    skills: skills.map((skill) => ({ ...skill, ...patches[skill.id] })),
  };
};

/** 홈에 보여줄 글 요약, 대표 스킬, 기본 정보 */
export const getHomeData = ({ basicInfo, sections, skills }) => ({
  basicInfo,
  content: getHomeSections(sections)
    .filter(({ content }) => content.trim())
    .map(({ id, title, content }) => ({ id, title, summary: summarize(content) })),
  skills: getTopSkills(skills),
});
