/** 프로젝트 전환(캔버스)의 수치 계산. 값은 레퍼런스(plan-az.com)의 render() 를 따릅니다. */
const MAX_ROTATE = 0.16;
const PARALLAX_RATIO = 0.18;
const MIN_SCALE = 0.5;
const TRAVEL_RATIO = 1.1;

const lerp = (start, end, t) => start * (1 - t) + end * t;

/** 핀 전체 진행률(0~1)을 "몇 번째 전환의 어디쯤인지"로 바꿉니다. */
export function getSegment(progress, count) {
  const last = Math.max(count - 1, 0);
  const position = Math.min(Math.max(progress, 0), 1) * last;
  const index = Math.floor(position);
  return { index, nextIndex: Math.min(index + 1, last), p: position - index };
}

/** 전환 진행률 p 에서 나가는 화면과 들어오는 화면의 창 크기·위치·회전·그림 이동량 */
export function getTransition(p, index, vh) {
  const wobble = index === 0 ? Math.sin(p * Math.PI) * (MAX_ROTATE / 8) : 0;
  return {
    leaving: {
      scale: lerp(1, MIN_SCALE, p),
      y: lerp(0, -vh * TRAVEL_RATIO, p),
      rotate: lerp(0, -MAX_ROTATE, p) + wobble,
      imageY: lerp(0, -vh * PARALLAX_RATIO, p),
    },
    entering: {
      scale: lerp(MIN_SCALE, 1, p),
      y: lerp(vh * TRAVEL_RATIO, 0, p),
      rotate: lerp(MAX_ROTATE, 0, p),
      imageY: lerp(vh * PARALLAX_RATIO, 0, p),
    },
  };
}
