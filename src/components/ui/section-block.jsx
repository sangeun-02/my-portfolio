import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

/**
 * 전체 너비 배경 + 중앙정렬 Card 로 이루어진 섹션 블록
 *
 * Props:
 * @param {string} id - 섹션 id (앵커용) [Required]
 * @param {string} label - 노란 배지에 표시할 섹션 번호/이름 [Required]
 * @param {string} title - 섹션 제목 [Required]
 * @param {string} description - 섹션 설명 문구 [Required]
 * @param {string} background - 섹션 배경 (CSS 값) [Optional, 기본값: 'var(--color-bg-primary)']
 * @param {boolean} isDark - 어두운 배경 여부 (true 이면 흰 글씨 사용) [Optional, 기본값: false]
 *
 * Example usage:
 * <SectionBlock id="hero" label="01" title="Hero" description="..." isDark background="..." />
 */
function SectionBlock({
  id,
  label,
  title,
  description,
  background = 'var(--color-bg-primary)',
  isDark = false,
}) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background,
        py: { xs: 6, md: 10 },
        px: { xs: 2, md: 3 },
      }}
    >
      <Container maxWidth="md" disableGutters>
        <Card
          variant="outlined"
          sx={{
            textAlign: 'center',
            borderRadius: 3,
            bgcolor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'var(--color-bg-primary)',
            borderColor: isDark ? 'var(--color-border-on-dark)' : 'var(--color-border)',
          }}
        >
          <CardContent sx={{ py: { xs: 4, md: 6 }, px: { xs: 2, md: 6 } }}>
            <Box
              sx={{
                display: 'inline-block',
                px: 1.5,
                py: 0.5,
                mb: 2,
                borderRadius: 10,
                bgcolor: 'var(--color-accent)',
                color: '#1a1a1a',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              {label}
            </Box>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontSize: { xs: '1.75rem', md: '2.5rem' },
                color: isDark ? 'var(--color-text-on-dark)' : 'var(--color-text-primary)',
              }}
            >
              {title}
            </Typography>
            <Typography
              sx={{
                mt: 2,
                fontSize: { xs: '1rem', md: '1.2rem' },
                lineHeight: 1.6,
                color: isDark ? 'var(--color-text-on-dark)' : 'var(--color-text-secondary)',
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

export default SectionBlock;
