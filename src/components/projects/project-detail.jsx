import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import ProjectLinks from '../ui/project-links.jsx';
import ProjectThumbnail from '../ui/project-thumbnail.jsx';
import TechStackList from '../ui/tech-stack-list.jsx';

/**
 * 프로젝트 상세 카드
 *
 * Props:
 * @param {object} project - projects 테이블의 한 행 [Required]
 *
 * Example usage:
 * <ProjectDetail project={ project } />
 */
function ProjectDetail({ project }) {
  return (
    <Card component="article" variant="outlined" sx={{ borderRadius: 1.5, bgcolor: 'background.paper', color: 'text.primary' }}>
      <ProjectThumbnail thumbnailUrl={project.thumbnail_url} title={project.title} isPriority sizes="(min-width: 900px) 900px, 100vw" />
      <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: { xs: 2, md: 4 } }}>
        <Typography component="h1" sx={{ fontSize: { xs: '1.75rem', md: '2.25rem' }, fontWeight: 800 }}>
          {project.title}
        </Typography>
        <Typography sx={{ lineHeight: 1.6, wordBreak: 'keep-all' }}>{project.description}</Typography>
        {project.contribution && (
          <Box sx={{ color: 'text.secondary' }}>{project.contribution}</Box>
        )}
        <TechStackList techStack={project.tech_stack} />
        {project.highlights.length > 0 && (
          <Box>
            <Typography component="h2" sx={{ fontSize: '1.1rem', fontWeight: 700, mb: 1 }}>
              주요 기능
            </Typography>
            <Box component="ul" sx={{ m: 0, pl: 2.5, lineHeight: 1.8, wordBreak: 'keep-all' }}>
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </Box>
          </Box>
        )}
        <ProjectLinks demoUrl={project.detail_url} githubUrl={project.github_url} />
      </CardContent>
    </Card>
  );
}

export default ProjectDetail;
