import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import { useSwipe } from '../../hooks/use-swipe.js';
import ProjectLinks from '../ui/project-links.jsx';
import ProjectThumbnail from '../ui/project-thumbnail.jsx';
import TechStackList from '../ui/tech-stack-list.jsx';

const CARD_SX = {
  display: 'grid',
  gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: '240px minmax(0, 1fr)', md: '360px minmax(0, 1fr)' },
  alignItems: 'center',
  borderRadius: 3,
  bgcolor: 'background.paper',
  color: 'text.primary',
  touchAction: 'pan-y pinch-zoom',
  transition: 'transform 0.25s ease, background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
  /* 터치 기기에서 호버 상태가 남지 않도록 마우스가 있을 때만 적용합니다. */
  '@media (hover: hover)': {
    '&:hover': {
      transform: 'scale(1.02)',
      bgcolor: '#f0f7ff',
      borderColor: 'primary.main',
      boxShadow: '0 12px 32px rgba(0, 55, 145, 0.16)',
    },
    '&:hover .project-card__title': { color: 'primary.main' },
    '&:hover .project-thumbnail__image': { transform: 'scale(1.05)' },
  },
  '@media (prefers-reduced-motion: reduce)': {
    transition: 'none',
    '&:hover': { transform: 'none' },
    '&:hover .project-thumbnail__image': { transform: 'none' },
  },
};

/**
 * 리스트 형태의 가로 긴 프로젝트 카드 (모바일에서는 세로 배치)
 *
 * Props:
 * @param {object} project - projects 테이블의 한 행 [Required]
 * @param {boolean} isPriority - 썸네일을 바로 불러올지 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <ProjectListCard project={ project } isPriority />
 */
function ProjectListCard({ project, isPriority = false }) {
  const navigate = useNavigate();
  const detailPath = `/projects/${project.id}`;
  const swipeHandlers = useSwipe({ onSwipeLeft: () => navigate(detailPath) });

  return (
    <Card component="article" variant="outlined" className="project-card" sx={CARD_SX} {...swipeHandlers}>
      <Box sx={{ alignSelf: { sm: 'stretch' }, display: 'flex', alignItems: 'center', p: { xs: 0, sm: 2 } }}>
        <Box sx={{ width: '100%', borderRadius: { sm: 2 }, overflow: 'hidden' }}>
          <ProjectThumbnail thumbnailUrl={project.thumbnail_url} title={project.title} isPriority={isPriority} />
        </Box>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, p: { xs: 2, md: 3 }, pl: { sm: 1, md: 1 } }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 1 }}>
          <Typography
            component="h2"
            className="project-card__title"
            sx={{ fontSize: { xs: '1.25rem', md: '1.5rem' }, fontWeight: 700, transition: 'color 0.25s ease' }}
          >
            {project.title}
          </Typography>
          {project.contribution && (
            <Box component="span" sx={{ fontSize: '0.85rem', color: 'text.secondary' }}>
              기여도 · {project.contribution}
            </Box>
          )}
        </Box>
        <Typography sx={{ lineHeight: 1.6, wordBreak: 'keep-all', color: 'text.secondary' }}>
          {project.description}
        </Typography>
        <TechStackList techStack={project.tech_stack} />
        <ProjectLinks demoUrl={project.detail_url} githubUrl={project.github_url} detailPath={detailPath} />
      </Box>
    </Card>
  );
}

export default ProjectListCard;
