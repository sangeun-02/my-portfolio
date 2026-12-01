import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import ProjectThumbnail from '../ui/project-thumbnail.jsx';

/**
 * Home 에 보여주는 대표 프로젝트 카드 (누르면 상세 화면으로 이동)
 *
 * Props:
 * @param {object} project - projects 테이블의 한 행 [Required]
 *
 * Example usage:
 * <FeaturedProjectCard project={ project } />
 */
function FeaturedProjectCard({ project }) {
  return (
    <Card variant="outlined" sx={{ height: '100%', borderRadius: 1.5, bgcolor: 'background.paper', color: 'text.primary' }}>
      <CardActionArea component={Link} to={`/projects/${project.id}`} sx={{ height: '100%' }}>
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <ProjectThumbnail thumbnailUrl={project.thumbnail_url} title={project.title} />
          <CardContent sx={{ flexGrow: 1 }}>
            <Typography component="h3" sx={{ fontSize: '1.2rem', fontWeight: 700 }}>
              {project.title}
            </Typography>
            <Typography sx={{ mt: 0.5, color: 'text.secondary', wordBreak: 'keep-all' }}>
              {project.description}
            </Typography>
          </CardContent>
        </Box>
      </CardActionArea>
    </Card>
  );
}

export default FeaturedProjectCard;
