import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

/** 없는 주소로 들어왔을 때의 안내 화면 */
function NotFoundPage() {
  return (
    <Box sx={{ flexGrow: 1, display: 'grid', placeContent: 'center', justifyItems: 'center', gap: 3, px: 3, py: 12, textAlign: 'center' }}>
      <Typography component="h1" sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, fontWeight: 800, wordBreak: 'keep-all' }}>
        찾으시는 화면이 없습니다
      </Typography>
      <Button component={Link} to="/" variant="contained">
        홈으로
      </Button>
    </Box>
  );
}

export default NotFoundPage;
