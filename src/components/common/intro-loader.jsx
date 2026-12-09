import { useEffect, useLayoutEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './intro-loader.css';

/** 원이 끝까지 간 뒤 화면을 걷는 시각 (intro-loader.css 의 애니메이션 시간과 같게) */
const LEAVE_AFTER_MS = 2800;
/** 원에서부터 화면이 둥글게 열리는 시간 (intro-loader.css 의 transition 과 같게) */
const OPEN_MS = 700;
/** 원 뒤를 따라가는 잔상 개수 */
const ECHOES = [1, 2, 3, 4, 5];

const getFirstPhase = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'done' : 'play');

/**
 * 사이트에 들어올 때 한 번 보여주는 로딩 화면: 빨간 원이 왼쪽에서 오른쪽으로 가면, 그 원에서부터 화면이 둥글게 열립니다.
 * 클릭이나 키 입력으로 바로 넘길 수 있고, '움직임 줄이기' 설정에서는 보여주지 않습니다.
 *
 * Example usage:
 * <IntroLoader />
 */
function IntroLoader() {
  const [phase, setPhase] = useState(getFirstPhase);

  /* 재생 중에는 뒤 화면의 스크롤과 Hero 등장 애니메이션을 멈춰 둡니다. */
  useLayoutEffect(() => {
    if (phase !== 'play') return undefined;

    document.documentElement.dataset.intro = '';
    return () => {
      delete document.documentElement.dataset.intro;
      /* 숨겼던 스크롤바가 돌아오면 화면 폭이 줄어드므로, 스크롤 연출의 크기를 다시 잽니다. */
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
  }, [phase]);

  useEffect(() => {
    if (phase === 'done') return undefined;

    const isPlaying = phase === 'play';
    const next = () => setPhase(isPlaying ? 'leave' : 'done');
    const timer = setTimeout(next, isPlaying ? LEAVE_AFTER_MS : OPEN_MS);
    if (isPlaying) window.addEventListener('keydown', next);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', next);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`intro ${phase === 'leave' ? 'is-leaving' : ''}`}
      aria-hidden="true"
      data-lenis-prevent
      onClick={() => setPhase('leave')}
    >
      <div className="intro__track">
        {ECHOES.map((step) => (
          <span key={step} className="intro__echo" style={{ '--step': step }} />
        ))}
        <span className="intro__dot" />
        <span className="intro__ring" />
      </div>
    </div>
  );
}

export default IntroLoader;
