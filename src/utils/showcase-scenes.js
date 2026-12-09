/**
 * 프로젝트 쇼케이스 장면: 빨간 원이 커지면서 그 안에서 기기 화면이 튀어나와 자리를 잡습니다.
 * 여기는 "무엇을 어디에" 만 정하고, 그리기는 draw-scene.js 가 맡습니다.
 *
 * wide 는 가로 화면, tall 은 세로 화면(회전 카드)의 자리입니다.
 * x, y 는 화면에 대한 비율, r 은 기울기(도), s 는 휴대폰이면 화면 높이, 브라우저면 화면 너비에 대한 비율입니다.
 */
const SCENES = {
  'ps-station': {
    background: '#0b1a3d',
    devices: [
      {
        kind: 'browser',
        shot: 'showcase/ps-station.webp',
        wide: { x: 0.72, y: 0.45, s: 0.48, r: -3 },
        tall: { x: 0.48, y: 0.335, s: 0.86, r: -4 },
        delay: 0,
      },
      {
        kind: 'phone',
        shot: 'showcase/ps-station-m0.webp',
        wide: { x: 0.885, y: 0.59, s: 0.56, r: 7 },
        tall: { x: 0.73, y: 0.44, s: 0.39, r: 8 },
        delay: 0.25,
      },
    ],
  },
  easyvices: {
    background: '#121317',
    devices: [
      {
        kind: 'phone',
        shot: 'showcase/easyvices-m1.webp',
        wide: { x: 0.59, y: 0.52, s: 0.58, r: -9 },
        tall: { x: 0.23, y: 0.39, s: 0.43, r: -10 },
        delay: 0.2,
      },
      {
        kind: 'phone',
        shot: 'showcase/easyvices-m2.webp',
        wide: { x: 0.875, y: 0.45, s: 0.58, r: 9 },
        tall: { x: 0.77, y: 0.35, s: 0.43, r: 10 },
        delay: 0.3,
      },
      {
        kind: 'phone',
        shot: 'showcase/easyvices-m0.webp',
        wide: { x: 0.735, y: 0.48, s: 0.74, r: 0 },
        tall: { x: 0.5, y: 0.37, s: 0.5, r: 0 },
        delay: 0,
      },
    ],
  },
};

/** 장면을 따로 정하지 않은 프로젝트: 썸네일을 브라우저 창 하나에 담습니다. (shot: null) */
const DEFAULT_SCENE = {
  background: '#121317',
  devices: [
    {
      kind: 'browser',
      shot: null,
      wide: { x: 0.72, y: 0.45, s: 0.48, r: -3 },
      tall: { x: 0.5, y: 0.34, s: 0.86, r: -4 },
      delay: 0,
    },
  ],
};

const CIRCLE = {
  wide: { x: 0.74, y: 0.47, from: 0.03, to: 0.4 },
  tall: { x: 0.5, y: 0.37, from: 0.03, to: 0.31 },
};

/**
 * 가로 배치(글자 왼쪽, 기기 오른쪽)는 1.45 이상에서 씁니다. showcase.css 의 29/20 과 같은 값입니다.
 * 그보다 좁으면 기기 위, 글자 아래이며, 사이 구간은 섞어서 카드가 커질 때 튀지 않게 합니다.
 */
const TALL_ASPECT = 1.25;
const WIDE_ASPECT = 1.45;

const clamp = (value) => Math.min(Math.max(value, 0), 1);
const lerp = (start, end, t) => start * (1 - t) + end * t;
const getWideness = (aspect) => clamp((aspect - TALL_ASPECT) / (WIDE_ASPECT - TALL_ASPECT));
const easeOut = (t) => 1 - (1 - t) ** 3;
/** 살짝 지나쳤다가 돌아오는 움직임 */
const easeOutBack = (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;

export function getScene({ title }) {
  return SCENES[title] ?? DEFAULT_SCENE;
}

/** 조립 진행률 t(0~1)에서의 빨간 원. radius 는 화면 높이와 너비 중 작은 쪽에 대한 비율입니다. */
export function getCircle(t, aspect) {
  const k = getWideness(aspect);
  const mix = (key) => lerp(CIRCLE.tall[key], CIRCLE.wide[key], k);
  /* 가로 화면에서는 원이 더 크게 보여야 합니다. */
  const grow = lerp(1, 1.12, k);
  return { x: mix('x'), y: mix('y'), radius: lerp(mix('from'), mix('to') * grow, easeOut(clamp(t))) };
}

/** 조립 진행률 t 에서 기기 하나의 위치, 크기 배율, 기울기, 불투명도 */
export function getPlacement(device, t, aspect) {
  const k = getWideness(aspect);
  const mix = (key) => lerp(device.tall[key], device.wide[key], k);
  const local = clamp((t - device.delay) / (1 - device.delay));
  const eased = local === 0 ? 0 : easeOutBack(local);
  const circle = getCircle(t, aspect);
  return {
    x: lerp(circle.x, mix('x'), eased),
    y: lerp(circle.y, mix('y'), eased),
    size: mix('s'),
    scale: lerp(0.25, 1, eased),
    rotate: lerp(mix('r') + 24, mix('r'), eased),
    alpha: clamp(local * 12),
  };
}
