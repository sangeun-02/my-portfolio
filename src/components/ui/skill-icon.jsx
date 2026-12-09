import Box from '@mui/material/Box';
import SvgIcon from '@mui/material/SvgIcon';
import { SKILL_ICONS, SKILL_LETTERS } from '../../utils/skill-icons.js';

/**
 * 기술 로고. 장식이므로 이름은 옆에 글자로 함께 보여줘야 합니다.
 *
 * Props:
 * @param {string} icon - 아이콘 키 [Required]
 * @param {number} size - 크기(px) [Optional, 기본값: 32]
 *
 * Example usage:
 * <SkillIcon icon="react" />
 */
function SkillIcon({ icon, size = 32 }) {
  const brand = SKILL_ICONS[icon];

  if (brand) {
    return (
      <SvgIcon aria-hidden sx={{ fontSize: size, color: 'var(--color-text-primary)' }}>
        <path d={brand.path} />
      </SvgIcon>
    );
  }

  return (
    <Box
      component="span"
      aria-hidden
      sx={{
        width: size, height: size, flexShrink: 0, display: 'grid', placeItems: 'center',
        border: '2px solid var(--color-text-primary)', borderRadius: '6px',
        fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: size * 0.45, lineHeight: 1,
      }}
    >
      {SKILL_LETTERS[icon] ?? '?'}
    </Box>
  );
}

export default SkillIcon;
