import { useEffect, useRef, useState } from 'react';
import './cursor-dot.css';

/** 60fps 기준으로 한 프레임에 남은 거리의 몇 %를 따라갈지 */
const FOLLOW = 0.2;
const FRAME_MS = 1000 / 60;
const INTERACTIVE = 'a, button, input, textarea, label, [role="button"]';

/** 마우스가 있고 '움직임 줄이기'를 켜지 않은 환경에서만 보여줍니다. */
const canFollow = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * 커서를 한 박자 늦게 따라다니는 빨간 원. 누를 수 있는 곳에서는 고리로 커집니다.
 * 기본 커서는 그대로 두고, 클릭을 가로채지 않습니다.
 *
 * Example usage:
 * <CursorDot />
 */
function CursorDot() {
  const [isEnabled] = useState(canFollow);
  const dotRef = useRef(null);

  useEffect(() => {
    if (!isEnabled) return undefined;

    const dot = dotRef.current;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    let lastTime = 0;

    const place = () => {
      dot.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
    };

    const step = (time) => {
      const elapsed = lastTime ? time - lastTime : FRAME_MS;
      const ratio = 1 - (1 - FOLLOW) ** (elapsed / FRAME_MS);
      lastTime = time;
      current.x += (target.x - current.x) * ratio;
      current.y += (target.y - current.y) * ratio;
      place();

      /* 다 따라잡으면 멈춰서 불필요하게 계속 그리지 않습니다. */
      const isSettled = Math.abs(target.x - current.x) < 0.1 && Math.abs(target.y - current.y) < 0.1;
      frame = isSettled ? 0 : requestAnimationFrame(step);
      if (isSettled) lastTime = 0;
    };

    const handleMove = (event) => {
      if (event.pointerType !== 'mouse') return;

      target.x = event.clientX;
      target.y = event.clientY;
      if (!dot.classList.contains('is-visible')) {
        Object.assign(current, target);
        place();
        dot.classList.add('is-visible');
      }
      dot.classList.toggle('is-link', Boolean(event.target.closest?.(INTERACTIVE)));
      if (!frame) frame = requestAnimationFrame(step);
    };

    const hide = () => dot.classList.remove('is-visible');

    window.addEventListener('pointermove', handleMove);
    document.documentElement.addEventListener('mouseleave', hide);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('mouseleave', hide);
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />;
}

export default CursorDot;
