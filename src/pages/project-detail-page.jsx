import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ProjectDetail from '../components/projects/project-detail.jsx';
import ProjectPager from '../components/projects/project-pager.jsx';
import ProjectStatus from '../components/projects/project-status.jsx';
import { useProjects } from '../hooks/use-projects.js';
import { useSwipe } from '../hooks/use-swipe.js';

/** 프로젝트 상세 페이지 (/projects/:projectId), 좌우 스와이프로 이전/다음 이동 */
function ProjectDetailPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { projects, isLoading, hasError, retry } = useProjects();

  const index = projects.findIndex(({ id }) => String(id) === projectId);
  const project = projects[index];
  const previous = index > 0 ? projects[index - 1] : null;
  const next = index >= 0 ? (projects[index + 1] ?? null) : null;

  const swipeHandlers = useSwipe({
    onSwipeLeft: () => next && navigate(`/projects/${next.id}`),
    onSwipeRight: () => (previous ? navigate(`/projects/${previous.id}`) : navigate('/projects')),
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  return (
    <Box
      {...swipeHandlers}
      sx={{ width: '100%', flexGrow: 1, py: { xs: 3, md: 6 }, px: { xs: 2, md: 3 }, touchAction: 'pan-y pinch-zoom' }}
    >
      <Container maxWidth="md" disableGutters>
        <Button
          component={Link}
          to="/projects"
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 2, minHeight: 44, color: 'var(--color-link)' }}
        >
          목록으로
        </Button>

        {isLoading || hasError ? (
          <ProjectStatus isLoading={isLoading} onRetry={retry} />
        ) : project ? (
          <>
            <ProjectDetail key={project.id} project={project} />
            <ProjectPager previous={previous} next={next} />
          </>
        ) : (
          <Box sx={{ py: 6, textAlign: 'center', color: 'var(--color-text-secondary)' }}>
            프로젝트를 찾을 수 없어요.
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default ProjectDetailPage;
