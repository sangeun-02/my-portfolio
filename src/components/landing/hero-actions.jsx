import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { CONTACT_INFO } from '../../utils/contact-info.js';
import { scrollToSection } from '../../utils/scroll-to-section.js';

/** contact-info.js 에 주소가 있는 항목만 보여줍니다. */
const SOCIALS = [
  { key: 'github', label: 'GitHub', Icon: GitHubIcon },
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedInIcon },
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon },
].filter(({ key }) => CONTACT_INFO[key]);

const BUTTON_SX = { borderRadius: 999, fontSize: '1rem', fontWeight: 700, whiteSpace: 'nowrap' };

/**
 * Hero 의 버튼 묶음: 프로젝트 보기(주요) → 연락하기(보조) → 소셜 링크
 *
 * Props:
 * @param {boolean} isStacked - 주요 버튼을 한 줄 전체로 쓰는 모바일 배치 [Optional, 기본값: false]
 * @param {number} spacingTop - 제목과의 간격 [Required]
 *
 * Example usage:
 * <HeroActions isStacked spacingTop={4} />
 */
function HeroActions({ isStacked = false, spacingTop }) {
  return (
    <Box className="hero__actions" sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5, mt: spacingTop }}>
      <Button
        variant="contained"
        className="hero__primary"
        endIcon={<ArrowDownwardIcon />}
        onClick={() => scrollToSection('projects')}
        sx={{
          ...BUTTON_SX,
          width: isStacked ? '100%' : 'auto',
          minHeight: 56,
          px: 4,
          /* 흰 글자 대비를 위해 포인트 색보다 조금 진한 빨강 */
          bgcolor: '#d91f17',
          color: '#fff',
          transition: 'transform 0.2s, background-color 0.2s',
          '&:hover': { bgcolor: '#b81710', transform: 'translateY(-3px)' },
          '& .MuiButton-endIcon': { transition: 'transform 0.2s' },
          '&:hover .MuiButton-endIcon': { transform: 'translateY(3px)' },
        }}
      >
        프로젝트 보기
      </Button>
      <Button
        variant="outlined"
        onClick={() => scrollToSection('contact')}
        sx={{
          ...BUTTON_SX,
          flex: isStacked ? 1 : '0 0 auto',
          minHeight: 48,
          px: 3,
          color: '#fff',
          borderColor: 'rgba(255, 255, 255, 0.45)',
          '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255, 255, 255, 0.1)' },
        }}
      >
        연락하기
      </Button>
      {SOCIALS.map(({ key, label, Icon }) => (
        <IconButton
          key={key}
          href={CONTACT_INFO[key]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} (새 탭)`}
          sx={{
            width: 48,
            height: 48,
            color: '#fff',
            transition: 'transform 0.2s, background-color 0.2s, color 0.2s',
            '&:hover': { bgcolor: '#fff', color: '#000', transform: 'translateY(-3px)' },
          }}
        >
          <Icon />
        </IconButton>
      ))}
    </Box>
  );
}

export default HeroActions;
