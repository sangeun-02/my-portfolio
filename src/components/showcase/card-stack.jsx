import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getShowcaseImageUrl } from '../../utils/get-thumbnail-url.js';

gsap.registerPlugin(ScrollTrigger);

/**
 * 좁은 화면(570px 이하)과 '움직임 줄이기' 설정에서 보여주는 세로 카드 목록
 *
 * Props:
 * @param {object[]} projects - 프로젝트 목록 [Required]
 * @param {boolean} isStatic - true 면 기울임과 움직임 없이 표시 [Required]
 *
 * Example usage:
 * <CardStack projects={ projects } isStatic={ false } />
 */
function CardStack({ projects, isStatic }) {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (isStatic) return undefined;

    const context = gsap.context(() => {
      gsap.utils.toArray('.sc-stack__card').forEach((card) => {
        gsap
          .timeline({ scrollTrigger: { trigger: card, start: '-=50% top', end: '+=50%', scrub: 1 } })
          .to(card.querySelector('img'), { yPercent: -10, scale: 1.3, ease: 'none', duration: 1 })
          .fromTo(
            card.querySelector('.sc-stack__name'),
            { rotation: -5, scale: 0.6 },
            { rotation: 0, scale: 1, ease: 'power1.inOut', duration: 1 },
            '<',
          );
      });
    }, rootRef);

    return () => context.revert();
  }, [projects, isStatic]);

  return (
    <div ref={rootRef} className={`sc-stack ${isStatic ? 'sc-stack--static' : ''}`}>
      {projects.map((project) => (
        <Link key={project.id} to={`/projects/${project.id}`} className="sc-stack__card">
          <img src={getShowcaseImageUrl(project)} alt="" loading="lazy" />
          <div className="sc-shade" />
          <div className="sc-stack__text">
            <p>{project.contribution}</p>
            <h3 className="sc-stack__name">{project.title}</h3>
            <p>{project.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default CardStack;
