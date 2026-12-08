import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import SectionHeading from './section-heading.jsx';

/**
 * 전체 너비 배경 위에 제목과 내용을 보여주는 섹션 블록
 *
 * Props:
 * @param {string} id - 섹션 id (앵커용) [Required]
 * @param {string} title - 섹션 제목 [Required]
 * @param {string} description - 섹션 설명 문구 [Optional, 기본값: '']
 * @param {string} background - 섹션 배경 (CSS 값) [Optional, 기본값: 'var(--color-bg-primary)']
 * @param {boolean} isDark - 어두운 배경 여부 [Optional, 기본값: false]
 * @param {ReactNode} children - 제목 아래 내용 [Optional]
 *
 * Example usage:
 * <SectionBlock id="about" title="About">...</SectionBlock>
 */
function SectionBlock({
  id,
  title,
  description,
  background = 'var(--color-bg-primary)',
  isDark = false,
  children,
}) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        width: '100%',
        background,
        color: isDark ? 'var(--color-text-on-dark)' : 'var(--color-text-primary)',
        py: { xs: 8, md: 14 },
      }}
    >
      <Container maxWidth="lg">
        <SectionHeading title={title} description={description} isDark={isDark} />
        {children}
      </Container>
    </Box>
  );
}

export default SectionBlock;
