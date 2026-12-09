/** "스킬 추가" 에서 고를 수 있는 기술. 새로 추가하면 숙련도 50 으로 시작합니다. */
const preset = (icon, name, category, description) => ({
  id: icon,
  icon,
  name,
  level: 50,
  category,
  isMain: false,
  description,
});

export const SKILL_PRESETS = [
  preset('vue', 'Vue.js', 'Frontend', '화면을 만드는 프레임워크'),
  preset('angular', 'Angular', 'Frontend', '화면을 만드는 프레임워크'),
  preset('typescript', 'TypeScript', 'Frontend', '타입을 더한 JavaScript'),
  preset('nodejs', 'Node.js', 'Backend', '서버에서 실행하는 JavaScript'),
  preset('python', 'Python', 'Backend', '범용 프로그래밍 언어'),
  preset('java', 'Java', 'Backend', '범용 프로그래밍 언어'),
  preset('git', 'Git', '도구 & 기타', '코드 변경 이력 관리'),
  preset('react-native', 'React Native', '도구 & 기타', '모바일 앱 제작'),
  preset('mongodb', 'MongoDB', '도구 & 기타', '문서형 데이터베이스'),
];

/** 사이트 팔레트(검정, 회색, 빨강) 안에서만 구분합니다. */
export const CATEGORY_COLORS = {
  Frontend: '#191919',
  Framework: '#666666',
  Design: '#f4281f',
  Backend: '#8f140f',
  '도구 & 기타': '#a3a3a3',
};
