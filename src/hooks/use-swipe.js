import { useRef } from 'react';

/** 이 거리(px) 이상 가로로 움직여야 스와이프로 인정합니다. */
const MIN_DISTANCE = 70;
/** 세로 스크롤과 헷갈리지 않도록 가로 이동이 세로보다 충분히 커야 합니다. */
const DIRECTION_RATIO = 1.5;

/** 터치 좌우 스와이프를 감지해 요소에 연결할 이벤트 핸들러를 돌려줍니다. */
export function useSwipe({ onSwipeLeft, onSwipeRight }) {
  const start = useRef(null);

  const onTouchStart = ({ touches }) => {
    start.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
  };

  const onTouchEnd = ({ changedTouches }) => {
    if (!start.current) return;

    const dx = changedTouches[0].clientX - start.current.x;
    const dy = changedTouches[0].clientY - start.current.y;
    start.current = null;

    if (Math.abs(dx) < MIN_DISTANCE || Math.abs(dx) < Math.abs(dy) * DIRECTION_RATIO) return;

    if (dx < 0) onSwipeLeft?.();
    else onSwipeRight?.();
  };

  const onTouchCancel = () => {
    start.current = null;
  };

  return { onTouchStart, onTouchEnd, onTouchCancel };
}
