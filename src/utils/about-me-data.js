/**
 * About Me 에 나오는 정보입니다. 글과 사진은 여기만 고치면 홈과 About 에 함께 반영됩니다.
 * showInHome 이 true 인 글만 홈에도 보입니다. photo 가 빈 문자열이면 기본 실루엣을 보여줍니다.
 */
export const ABOUT_ME_DATA = {
  basicInfo: {
    name: '김상은',
    education: '경성대학교 시각디자인학과',
    major: '시각디자인',
    experience: '신입',
    photo: '',
  },
  sections: [
    {
      id: 'dev-story',
      title: '디자인 스토리',
      content: '문제를 풀었을 때의 보람이 좋아 디자인을 합니다.',
      showInHome: true,
    },
    {
      id: 'philosophy',
      title: '디자인 철학',
      content: '사용자가 흐름을 이해하고, 헷갈리지 않고, 쉽게 다가갈 수 있는 화면을 만듭니다.',
      showInHome: true,
    },
    {
      id: 'personal',
      title: '개인적인 이야기',
      content:
        '비디오 게임과 책, 영화를 좋아합니다. 무언가를 또 다른 관점으로 보게 되는 것이 재미있기 때문입니다.',
      showInHome: false,
    },
  ],
  /** TODO: 퍼센트는 본인 기준에 맞게 확인하세요. Photoshop, Illustrator 의 65 는 임시값입니다. */
  skills: [
    { id: 1, icon: 'html', name: 'HTML', level: 80, category: 'Frontend', isMain: true, description: '화면의 구조를 짭니다.' },
    { id: 2, icon: 'css', name: 'CSS', level: 75, category: 'Frontend', isMain: false, description: '배치와 반응형 화면을 만듭니다.' },
    { id: 3, icon: 'javascript', name: 'JavaScript', level: 70, category: 'Frontend', isMain: false, description: '화면의 동작과 인터랙션을 만듭니다.' },
    { id: 4, icon: 'react', name: 'React', level: 60, category: 'Framework', isMain: false, description: '화면을 컴포넌트로 나눠 만듭니다.' },
    { id: 5, icon: 'figma', name: 'Figma', level: 65, category: 'Design', isMain: true, description: '와이어프레임, 화면 설계, 프로토타입' },
    { id: 6, icon: 'photoshop', name: 'Photoshop', level: 65, category: 'Design', isMain: true, description: '이미지 보정, 합성' },
    { id: 7, icon: 'illustrator', name: 'Illustrator', level: 65, category: 'Design', isMain: true, description: '아이콘, 그래픽 제작' },
  ],
};

/** 홈에 보여줄 글만 골라냅니다. */
export const getHomeSections = (sections) => sections.filter(({ showInHome }) => showInHome);
