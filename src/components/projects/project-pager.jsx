import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

const BUTTON_SX = { minHeight: 44, textTransform: 'none', color: 'var(--color-link)' };

/**
 * 상세 화면의 이전 / 다음 프로젝트 이동 버튼
 *
 * Props:
 * @param {object} previous - 이전 프로젝트 [Optional, 기본값: null]
 * @param {object} next - 다음 프로젝트 [Optional, 기본값: null]
 *
 * Example usage:
 * <ProjectPager previous={ previous } next={ next } />
 */
function ProjectPager({ previous = null, next = null }) {
  return (
    <Box component="nav" aria-label="다른 프로젝트" sx={{ mt: 2, display: 'flex', justifyContent: 'space-between' }}>
      {previous ? (
        <Button component={Link} to={`/projects/${previous.id}`} sx={BUTTON_SX}>
          ← {previous.title}
        </Button>
      ) : (
        <span />
      )}
      {next && (
        <Button component={Link} to={`/projects/${next.id}`} sx={BUTTON_SX}>
          {next.title} →
        </Button>
      )}
    </Box>
  );
}

export default ProjectPager;
