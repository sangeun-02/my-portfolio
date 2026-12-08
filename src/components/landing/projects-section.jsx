import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

/** 쇼케이스(GSAP, Supabase 포함)는 첫 화면을 먼저 그린 뒤 따로 불러옵니다. */
const ProjectShowcase = lazy(() => import('../showcase/project-showcase.jsx'));

/** Home 의 Projects 섹션: 회전 카드 → 프로젝트 전환 → 전체 보기 */
function ProjectsSection() {
  return (
    <Box component="section" id="projects" className="sc-section">
      <Suspense
        fallback={
          <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
            <CircularProgress color="inherit" aria-label="프로젝트 불러오는 중" />
          </Box>
        }
      >
        <div className="sc-header">
          <h2>Projects</h2>
          <Link className="sc-more" to="/projects">
            전체 보기
          </Link>
        </div>
        <ProjectShowcase />
        <div className="sc-footer">
          <Link className="sc-more" to="/projects">
            전체 보기
          </Link>
        </div>
      </Suspense>
    </Box>
  );
}

export default ProjectsSection;
