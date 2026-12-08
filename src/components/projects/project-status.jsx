import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

/**
 * 프로젝트 데이터의 로딩 / 오류 상태 표시
 *
 * Props:
 * @param {boolean} isLoading - 불러오는 중 여부 [Required]
 * @param {function} onRetry - 다시 시도 버튼을 눌렀을 때 실행할 함수 [Required]
 *
 * Example usage:
 * <ProjectStatus isLoading={ isLoading } onRetry={ retry } />
 */
function ProjectStatus({ isLoading, onRetry }) {
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress color="inherit" aria-label="프로젝트 불러오는 중" />
      </Box>
    );
  }

  return (
    <Alert
      severity="error"
      action={
        <Button color="inherit" size="small" onClick={onRetry}>
          다시 시도
        </Button>
      }
    >
      프로젝트를 불러오지 못했습니다.
    </Alert>
  );
}

export default ProjectStatus;
