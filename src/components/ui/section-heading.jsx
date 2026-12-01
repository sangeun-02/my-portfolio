import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

/**
 * 왼쪽 정렬 섹션 제목
 *
 * Props:
 * @param {string} title - 섹션 제목 [Required]
 * @param {string} description - 제목 아래 설명 [Optional, 기본값: '']
 * @param {boolean} isDark - 어두운 배경 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <SectionHeading title="Contact" isDark />
 */
function SectionHeading({ title, description = '', isDark = false }) {
  return (
    <Box sx={{ mb: 3, color: isDark ? 'var(--color-text-on-dark)' : 'var(--color-text-primary)' }}>
      <Typography variant="h2" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '2rem' } }}>
        {title}
      </Typography>
      {description && (
        <Typography sx={{ mt: 1, lineHeight: 1.6, wordBreak: 'keep-all', opacity: 0.8 }}>
          {description}
        </Typography>
      )}
    </Box>
  );
}

export default SectionHeading;
