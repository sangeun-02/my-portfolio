import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { drawScene, loadScene } from '../../utils/draw-scene.js';
import { getSegment, getTransition } from '../../utils/showcase-math.js';
import ProjectCaption from './project-caption.jsx';

gsap.registerPlugin(ScrollTrigger);

const RADIUS = 40;
const PADDING = 10;
/** 레퍼런스: 전환 3번에 화면 높이의 400% */
const SCROLL_PER_TRANSITION = 133;

/** 기울어진 "창"만 움직이고, 장면은 화면 크기 그대로 둔 채 세로로만 옮깁니다. */
function drawWindow(ctx, loaded, { scale, y, rotate, imageY }, vw, vh, assembly) {
  const width = vw * scale;
  const height = vh * scale;

  ctx.save();
  ctx.translate(vw / 2, vh / 2);
  ctx.rotate(rotate);
  ctx.beginPath();
  ctx.roundRect(-width / 2 - PADDING, y - height / 2 - PADDING, width + PADDING * 2, height + PADDING * 2, RADIUS);
  ctx.clip();
  ctx.translate(-vw / 2, -vh / 2 + imageY);
  drawScene(ctx, loaded, vw, vh, assembly);
  ctx.restore();
}

/** 들어오는 장면은 전환이 어느 정도 진행된 뒤부터 조립을 시작해, 도착할 때 끝납니다. */
const getEnteringAssembly = (p) => Math.min(Math.max((p - 0.25) / 0.75, 0), 1);

/**
 * 스크롤에 따라 다음 프로젝트로 넘어가는 캔버스 전환
 *
 * Props:
 * @param {object[]} projects - 2개 이상의 프로젝트 [Required]
 *
 * Example usage:
 * <TransitionCanvas projects={ projects } />
 */
function TransitionCanvas({ projects }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const count = projects.length;
    let progress = 0;

    const draw = () => {
      const vw = canvas.clientWidth;
      const vh = canvas.clientHeight;
      const { index, nextIndex, p } = getSegment(progress, count);

      ctx.clearRect(0, 0, vw, vh);
      if (index === nextIndex) {
        drawScene(ctx, scenes[index], vw, vh, 1);
      } else {
        const { leaving, entering } = getTransition(p, index, vh);
        drawWindow(ctx, scenes[index], leaving, vw, vh, 1);
        drawWindow(ctx, scenes[nextIndex], entering, vw, vh, getEnteringAssembly(p));
      }
      setActiveIndex(p < 0.5 ? index : nextIndex);
    };

    const scenes = projects.map((project) => loadScene(project, () => draw()));

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };

    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: stage,
        start: 'top top',
        end: `+=${(count - 1) * SCROLL_PER_TRANSITION}%`,
        pin: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progress = self.progress;
          draw();
        },
        onRefresh: (self) => {
          progress = self.progress;
          resize();
        },
      });
    });

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      scenes.forEach((scene) => scene.dispose());
      context.revert();
    };
  }, [projects]);

  return (
    <div className="sc-canvas-wrap">
      <div ref={stageRef} className="sc-canvas">
        <canvas ref={canvasRef} aria-hidden="true" />
        <div className="sc-shade" />
        {projects.map((project, index) => (
          <ProjectCaption
            key={project.id}
            project={project}
            className={index === activeIndex ? 'is-active' : ''}
          />
        ))}
      </div>
    </div>
  );
}

export default TransitionCanvas;
