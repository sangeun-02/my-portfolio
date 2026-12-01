import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

/** 대표작(Supabase 포함)은 첫 화면을 먼저 그린 뒤 따로 불러옵니다. */
const FeaturedProjects = lazy(() => import('./featured-projects.jsx'));

/** Home 의 Projects 섹션 (퍼플 그라데이션 배경): 대표작 + 더 보기 */
function ProjectsSection() {
  return (
    <Box
      component="section"
      id="projects"
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        background: 'linear-gradient(180deg, var(--color-bg-gradient-start) 0%, var(--color-bg-gradient-end) 100%)',
        py: { xs: 6, md: 10 },
        px: { xs: 2, md: 3 },
      }}
    >
      <Container maxWidth="md" disableGutters>
        <Box sx={{ textAlign: 'center', color: 'var(--color-text-on-dark)', mb: 4 }}>
          <Box
            sx={{
              display: 'inline-block',
              px: 1.5,
              py: 0.5,
              mb: 2,
              borderRadius: 10,
              bgcolor: 'var(--color-accent)',
              color: '#1a1a1a',
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            04 · PROJECTS
          </Box>
          <Typography variant="h2" component="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' } }}>
            Projects
          </Typography>
        </Box>

        <Suspense
          fallback={
            <Box sx={{ minHeight: 300, display: 'grid', placeItems: 'center' }}>
              <CircularProgress color="inherit" aria-label="프로젝트 불러오는 중" />
            </Box>
          }
        >
          <FeaturedProjects />
        </Suspense>

        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button
            component={Link}
            to="/projects"
            variant="outlined"
            sx={{ minHeight: 44, px: 4, color: 'var(--color-text-on-dark)', borderColor: 'var(--color-border-on-dark)' }}
          >
            더 보기
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default ProjectsSection;
