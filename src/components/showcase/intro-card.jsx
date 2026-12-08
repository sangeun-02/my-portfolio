import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { drawScene, loadScene } from '../../utils/draw-scene.js';
import CoverFace from './cover-face.jsx';
import ProjectCaption from './project-caption.jsx';

gsap.registerPlugin(ScrollTrigger);
/* 휴대폰 주소창이 접히고 펴질 때마다 스크롤 위치를 다시 계산하지 않습니다. */
ScrollTrigger.config({ ignoreMobileResize: true });

/** 화면 폭 구간별 스크롤 설정 (레퍼런스와 동일) */
const RANGES = [
  {
    query: '(min-width: 1025px)',
    enter: { start: '-=10% top', end: '+=70%', fade: 1, rise: 2 },
    spin: { end: '+=400%', scrub: 1, expandAt: '>-=1' },
  },
  {
    query: '(min-width: 821px) and (max-width: 1024px)',
    enter: { start: '-=8% top', end: '+=50%', fade: 0.2, rise: 0.1 },
    spin: { end: '+=300%', scrub: 1, expandAt: '<' },
  },
  {
    query: '(min-width: 571px) and (max-width: 820px)',
    enter: { start: '-=10% top', end: '+=50%', fade: 1, rise: 0.5 },
    spin: { end: '+=200%', scrub: 0.5, expandAt: '<' },
  },
  {
    query: '(max-width: 570px)',
    enter: { start: '-=10% top', end: '+=50%', fade: 1, rise: 0.5 },
    spin: { end: '+=200%', scrub: 0.5, expandAt: '<' },
  },
];

function buildTimelines(root, { enter, spin }, assembly, draw) {
  const q = gsap.utils.selector(root);
  const card = q('.sc-card');
  const inner = q('.sc-card__inner');
  const ring = q('.sc-cover__spin');

  gsap.set(card, { xPercent: -50, yPercent: 30, rotationY: -20, rotationX: 2 });
  gsap.set(inner, { rotationY: -20, rotationX: 2 });
  assembly.t = 0;
  assembly.reveal = 0;
  draw();

  /* 1. 카드 등장 */
  gsap
    .timeline({ scrollTrigger: { trigger: root, start: enter.start, end: enter.end, scrub: 0.5 } })
    .to(root, { opacity: 1, visibility: 'visible', duration: enter.fade })
    .to(card, { yPercent: -50, duration: enter.rise }, '<');

  /* 2. 겹 움직임 → 회전 → 전체 화면 → 글자 */
  const layer = { duration: 2, ease: 'power1.inOut' };
  const timeline = gsap
    .timeline({ scrollTrigger: { trigger: root, start: '-=10% top', end: spin.end, scrub: spin.scrub } })
    /* 표지의 원이 먼저 살짝 숨 쉬듯 커집니다. */
    .fromTo(q('.sc-cover__dot'), { scale: 0.85, svgOrigin: '550 620' }, { scale: 1, ...layer }, 0)
    .to({}, { duration: 1 })
    .to(inner, { rotationX: 3, rotationY: 90, duration: 1 })
    .to(inner, { scale: 1.2, rotationX: 0, rotationY: 200, duration: 1 })
    .to(inner, { rotationX: 0, duration: 1 }, '+=1')
    .to({}, { duration: 1 }, '<+=0.2')
    .to(card, { width: '100%', height: '100%', rotationX: 0, rotationY: 0, duration: 1 }, spin.expandAt)
    .to(inner, { rotationY: 180, scale: 1, duration: 1 }, '<')
    .to(q('.sc-face'), { borderRadius: 0, duration: 1 }, '<')
    /* 카드가 커지는 동안 원이 부풀고, 거의 다 커졌을 때 작업 화면이 서서히 나타납니다. */
    .to(assembly, { t: 1, duration: 1.2, ease: 'none', onUpdate: draw }, '<')
    .to(assembly, { reveal: 1, duration: 1.3, ease: 'power1.out', onUpdate: draw }, '<+=0.7')
    .to(q('.sc-face .sc-caption'), { autoAlpha: 1, duration: 2 })
    .to(q('.sc-face__shade'), { opacity: 1, duration: 2 }, '<');

  /* 표지가 보이는 동안 글자 고리가 스크롤을 따라 돕니다. (맨 뒤에 넣어 다른 순서에 영향이 없습니다.) */
  timeline.fromTo(ring, { rotation: 0, svgOrigin: '550 620' }, { rotation: 240, duration: 4, ease: 'none' }, 0);
}

/**
 * 비스듬한 카드가 회전하며 전체 화면이 되는 첫 프로젝트 소개
 *
 * Props:
 * @param {object} project - 첫 번째 프로젝트 [Required]
 * @param {boolean} hasNext - 뒤에 캔버스 전환이 이어지는지 여부 [Required]
 *
 * Example usage:
 * <IntroCard project={ projects[0] } hasNext />
 */
function IntroCard({ project, hasNext }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const card = root.querySelector('.sc-card');
    const media = gsap.matchMedia();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const assembly = { t: 0, reveal: 0 };
    let loaded = null;

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!loaded || !width || !height) return;

      const ratio = window.devicePixelRatio || 1;
      const pixelWidth = Math.round(width * ratio);
      const pixelHeight = Math.round(height * ratio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawScene(ctx, loaded, width, height, assembly.t, assembly.reveal);
    };

    loaded = loadScene(project, () => draw());
    /* 카드 크기가 변할 때마다 다시 그립니다. */
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);

    RANGES.forEach((range) => media.add(range.query, () => buildTimelines(root, range, assembly, draw)));

    /*
     * 카드는 화면에 고정(fixed)되므로, 이 구간 밖에서는 반드시 숨깁니다.
     * 다음 전환이 있으면 캔버스가 화면 위에 닿는 순간 넘겨주고,
     * 없으면 구간 끝에 카드를 내려놓아 자연스럽게 위로 올라가게 합니다.
     */
    media.add('all', () => {
      const update = (self) => {
        const isPast = self.progress === 1;
        card.classList.toggle('is-hidden', !self.isActive && !(isPast && !hasNext));
        card.classList.toggle('is-released', isPast && !hasNext);
      };
      ScrollTrigger.create({
        trigger: root,
        start: 'top bottom',
        end: hasNext ? 'bottom top' : 'bottom bottom',
        onToggle: update,
        onRefresh: update,
      });
    });

    return () => {
      observer.disconnect();
      loaded.dispose();
      media.revert();
    };
  }, [hasNext, project]);

  return (
    <div ref={rootRef} className="sc-intro">
      <div className="sc-card is-hidden">
        <div className="sc-card__inner">
          {['front', 'back'].map((side) => (
            <div key={side} className={`sc-face sc-face--${side}`} aria-hidden={side === 'front'}>
              {side === 'front' ? (
                <CoverFace />
              ) : (
                <canvas ref={canvasRef} className="sc-face__scene" aria-hidden="true" />
              )}
              <div className="sc-face__shade sc-shade" />
              {side === 'back' && <ProjectCaption project={project} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default IntroCard;
