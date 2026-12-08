/**
 * 화면에 나오는 소개 문구를 모아 둔 곳입니다. 글은 여기만 고치면 됩니다.
 * about.story 가 빈 문자열이면 START 항목은 화면에 나오지 않습니다.
 * TODO: 취미의 연결 이야기, 기술의 설명과 수준은 본인 경험에 맞는지 확인하세요.
 */
export const PROFILE = {
  name: '김상은',
  role: 'UI/UX · 웹디자이너',
  hero: {
    lines: ['EASY TO READ.', 'HARD TO LEAVE.'],
    sub: '쉽게 읽히고, 잠시 머물게 되는 화면을 디자인합니다.',
  },
  about: {
    value: '사용자가 쉽게 이해하고, 잠시 머물게 하는 디자인.',
    story: '문제를 해결했을 때의 보람이 좋아서\n디자인을 시작했습니다.',
    hobbies: [
      { name: '비디오 게임', link: '설명서 없이도 알게 되는 화면 안내' },
      { name: '영화', link: '장면 전환과 속도로 시선 이끌기' },
      { name: '독서', link: '읽는 순서와 글의 위계' },
    ],
    goal: '계속 발전해서 좋은 디자이너가 되겠습니다.',
  },
  skillLevelNote: '중: 참고 자료를 보면서 혼자 결과물을 완성할 수 있는 수준',
  skills: [
    { name: 'Figma', work: '와이어프레임, 화면 설계, 프로토타입', level: '중' },
    { name: 'Photoshop', work: '이미지 보정, 합성', level: '중' },
    { name: 'Illustrator', work: '아이콘, 그래픽 제작', level: '중' },
    { name: 'HTML · CSS', work: '반응형 화면 구현', level: '중' },
    { name: 'JavaScript · React', work: '컴포넌트, 인터랙션', level: '중' },
  ],
};
