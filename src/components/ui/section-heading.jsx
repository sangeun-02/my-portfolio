import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

/**
 * 매거진형 섹션 제목: 가는 선 + 큰 대문자 제목
 *
 * Props:
 * @param {string} title - 섹션 제목 [Required]
 * @param {string} description - 제목 아래 설명 [Optional, 기본값: '']
 * @param {boolean} isDark - 어두운 배경 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <SectionHeading title="About" />
 */
function SectionHeading({ title, description = '', isDark = false }) {
  return (
    <Box
      sx={{
        mb: { xs: 4, md: 6 },
        pt: 2,
        borderTop: '1px solid',
        borderColor: isDark ? 'var(--color-border-on-dark)' : 'var(--color-text-primary)',
        color: isDark ? 'var(--color-text-on-dark)' : 'var(--color-text-primary)',
      }}
    >
      <Typography
        variant="h2"
        component="h2"
        sx={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', textTransform: 'uppercase', overflowWrap: 'anywhere' }}
      >
        {title}
      </Typography>
      {description && (
        <Typography sx={{ mt: 1.5, wordBreak: 'keep-all', opacity: 0.8 }}>{description}</Typography>
      )}
    </Box>
  );
}

export default SectionHeading;
