import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import SectionHeading from './section-heading.jsx';

/**
 * 전체 너비 배경 위에 제목과 설명을 보여주는 섹션 블록
 *
 * Props:
 * @param {string} id - 섹션 id (앵커용) [Required]
 * @param {string} title - 섹션 제목 [Required]
 * @param {string} description - 섹션 설명 문구 [Required]
 * @param {string} background - 섹션 배경 (CSS 값) [Optional, 기본값: 'var(--color-bg-primary)']
 * @param {boolean} isDark - 어두운 배경 여부 (true 이면 흰 글씨 사용) [Optional, 기본값: false]
 *
 * Example usage:
 * <SectionBlock id="hero" title="Hero" description="..." isDark background="..." />
 */
function SectionBlock({
  id,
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
        <SectionHeading title={title} description={description} isDark={isDark} />
      </Container>
    </Box>
  );
}

export default SectionBlock;
