import Box from '@mui/material/Box';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ActionButton from './action-button.jsx';

/**
 * 프로젝트 링크 버튼 묶음 (Live Demo / GitHub / View Details)
 *
 * Props:
 * @param {string} demoUrl - 배포된 사이트 주소 [Required]
 * @param {string} githubUrl - 소스코드 주소 (없으면 버튼 숨김) [Optional]
 * @param {string} detailPath - 상세 화면 경로 (없으면 View Details 숨김) [Optional]
 *
 * Example usage:
 * <ProjectLinks demoUrl={ url } githubUrl={ repo } detailPath="/projects/1" />
 */
function ProjectLinks({ demoUrl, githubUrl, detailPath }) {
  return (
    <Box
      className="project-links"
      sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, flexWrap: 'wrap', gap: 1 }}
    >
      <ActionButton href={demoUrl} variant="contained" startIcon={<OpenInNewIcon />}>
        Live Demo
      </ActionButton>
      {githubUrl && (
        <ActionButton href={githubUrl} startIcon={<GitHubIcon />}>
          GitHub
        </ActionButton>
      )}
      {detailPath && (
        <ActionButton to={detailPath} variant="text" startIcon={<ArrowForwardIcon />}>
          View Details
        </ActionButton>
      )}
    </Box>
  );
}

export default ProjectLinks;
