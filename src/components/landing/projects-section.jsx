import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import SectionHeading from '../ui/section-heading.jsx';

/** 대표작(Supabase 포함)은 첫 화면을 먼저 그린 뒤 따로 불러옵니다. */
const FeaturedProjects = lazy(() => import('./featured-projects.jsx'));

/** Home 의 Projects 섹션 (기본 배경): 대표작 + 전체 보기 */
function ProjectsSection() {
  return (
    <Box
      component="section"
      id="projects"
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        background: 'var(--color-bg-primary)',
        py: { xs: 6, md: 10 },
        px: { xs: 2, md: 3 },
      }}
    >
      <Container maxWidth="md" disableGutters>
        <SectionHeading title="Projects" />

        <Suspense
          fallback={
            <Box sx={{ minHeight: 300, display: 'grid', placeItems: 'center' }}>
              <CircularProgress aria-label="프로젝트 불러오는 중" />
            </Box>
          }
        >
          <FeaturedProjects />
        </Suspense>

        <Box sx={{ mt: 3, textAlign: 'right' }}>
          <Button
            component={Link}
            to="/projects"
            variant="outlined"
            sx={{ minHeight: 44, px: 4, color: 'var(--color-link)', borderColor: 'var(--color-border)' }}
          >
            전체 보기
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default ProjectsSection;
