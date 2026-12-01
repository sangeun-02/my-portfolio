import Grid from '@mui/material/Grid';
import { useProjects } from '../../hooks/use-projects.js';
import ProjectStatus from '../projects/project-status.jsx';
import FeaturedProjectCard from './featured-project-card.jsx';

/** Home 에 보여줄 대표작 최대 개수 */
const MAX_FEATURED = 4;

/**
 * 표시 순서가 앞선 대표 프로젝트 목록
 *
 * Example usage:
 * <FeaturedProjects />
 */
function FeaturedProjects() {
  const { projects, isLoading, hasError, retry } = useProjects();

  if (isLoading || hasError) return <ProjectStatus isLoading={isLoading} onRetry={retry} />;

  return (
    <Grid container spacing={3}>
      {projects.slice(0, MAX_FEATURED).map((project) => (
        <Grid key={project.id} size={{ xs: 12, sm: 6 }}>
          <FeaturedProjectCard project={project} />
        </Grid>
      ))}
    </Grid>
  );
}

export default FeaturedProjects;
