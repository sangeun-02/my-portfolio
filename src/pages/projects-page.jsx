import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import ProjectListCard from '../components/projects/project-list-card.jsx';
import ProjectStatus from '../components/projects/project-status.jsx';
import { useProjects } from '../hooks/use-projects.js';

/** Projects 페이지: 게시된 프로젝트를 리스트 형태로 보여줍니다. */
function ProjectsPage() {
  const { projects, isLoading, hasError, retry } = useProjects();

  return (
    <Box sx={{ width: '100%', flexGrow: 1, py: { xs: 4, md: 8 }, px: { xs: 2, md: 3 } }}>
      <Container maxWidth="md" disableGutters>
        <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 5 } }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{ fontSize: { xs: '2rem', md: '3rem' }, color: 'var(--color-text-primary)' }}
          >
            Projects
          </Typography>
          <Typography sx={{ mt: 1, color: 'var(--color-text-secondary)', wordBreak: 'keep-all' }}>
            직접 만들고 배포한 작업들이에요.
          </Typography>
          <Box
            sx={{ display: 'none', mt: 1, fontSize: '0.8rem', color: 'var(--color-text-secondary)',
              '@media (pointer: coarse)': { display: 'block' } }}
          >
            카드를 왼쪽으로 밀면 상세 화면이 열려요.
          </Box>
        </Box>

        {isLoading || hasError ? (
          <ProjectStatus isLoading={isLoading} onRetry={retry} />
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {projects.length === 0 && (
              <Box sx={{ textAlign: 'center', color: 'var(--color-text-secondary)' }}>
                아직 공개된 프로젝트가 없어요.
              </Box>
            )}
            {projects.map((project, index) => (
              <ProjectListCard key={project.id} project={project} isPriority={index === 0} />
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default ProjectsPage;
