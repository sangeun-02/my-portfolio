import { useEffect, useMemo } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '@fontsource/archivo/400.css';
import '@fontsource/archivo/800.css';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import { useProjects } from '../../hooks/use-projects.js';
import ProjectStatus from '../projects/project-status.jsx';
import CardStack from './card-stack.jsx';
import IntroCard from './intro-card.jsx';
import TransitionCanvas from './transition-canvas.jsx';
import './showcase.css';

const MAX_FEATURED = 4;

/**
 * Home 의 대표 프로젝트 쇼케이스
 *
 * Example usage:
 * <ProjectShowcase />
 */
function ProjectShowcase() {
  const { projects, isLoading, hasError, retry } = useProjects();
  const isNarrow = useMediaQuery('(max-width: 570px)', { noSsr: true });
  const isReduced = useMediaQuery('(prefers-reduced-motion: reduce)', { noSsr: true });

  const featured = useMemo(() => projects.slice(0, MAX_FEATURED), [projects]);
  const isStack = isNarrow || isReduced;

  /* 데이터가 늦게 도착하면 스크롤 위치를 다시 계산합니다. */
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [featured, isStack]);

  if (isLoading || hasError) return <ProjectStatus isLoading={isLoading} onRetry={retry} />;
  if (projects.length === 0) return <p className="sc-empty">공개된 프로젝트가 없습니다.</p>;

  if (isStack) return <CardStack projects={featured} isStatic={isReduced} />;

  return (
    <div className="sc-stage">
      <IntroCard project={featured[0]} hasNext={featured.length > 1} />
      {featured.length > 1 && <TransitionCanvas projects={featured} />}
    </div>
  );
}

export default ProjectShowcase;
