import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

/**
 * 개발 예정 페이지용 중앙정렬 안내 카드
 *
 * Props:
 * @param {string} title - 페이지 제목 [Required]
 * @param {string} description - 안내 문구 [Required]
 *
 * Example usage:
 * <PagePlaceholder title="About Me" description="About Me 페이지가 개발될 공간입니다." />
 */
function PagePlaceholder({ title, description }) {
  return (
    <Box
      sx={{
        width: '100%',
        flexGrow: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        py: { xs: 2, md: 4 },
        px: { xs: 2, md: 3 },
      }}
    >
      <Container maxWidth="md" disableGutters>
        <Card
          variant="outlined"
          sx={{
            textAlign: 'center',
            borderRadius: 3,
            borderColor: 'var(--color-border)',
            borderTop: '4px solid var(--color-primary)',
            bgcolor: 'var(--color-bg-primary)',
          }}
        >
          <CardContent sx={{ py: { xs: 4, md: 8 }, px: { xs: 2, md: 6 } }}>
            <Typography
              variant="h2"
              component="h1"
              sx={{ fontSize: { xs: '2rem', md: '3rem' }, color: 'var(--color-text-primary)' }}
            >
              {title}
            </Typography>
            <Typography
              sx={{
                mt: 2,
                fontSize: { xs: '1rem', md: '1.2rem' },
                color: 'var(--color-text-secondary)',
              }}
            >
              {description}
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

export default PagePlaceholder;
