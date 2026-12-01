import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import CodeIcon from '@mui/icons-material/Code';
import SvgIcon from '@mui/material/SvgIcon';
import { TECH_ICONS } from '../../utils/tech-icons.js';

/**
 * 아이콘형 기술 스택 목록 (아이콘 + 이름)
 *
 * Props:
 * @param {array} techStack - 기술 이름 목록 [Required]
 *
 * Example usage:
 * <TechStackList techStack={ ['React', 'Supabase'] } />
 */
function TechStackList({ techStack }) {
  return (
    <Box
      component="ul"
      className="tech-stack"
      aria-label="기술 스택"
      sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', gap: 1 }}
    >
      {techStack.map((name) => {
        const brand = TECH_ICONS[name];

        return (
          <li key={name}>
            <Chip
              size="small"
              variant="outlined"
              label={name}
              icon={
                brand ? (
                  <SvgIcon sx={{ '&&': { color: `#${brand.hex}` } }}>
                    <path d={brand.path} />
                  </SvgIcon>
                ) : (
                  <CodeIcon />
                )
              }
              sx={{ px: 0.5, bgcolor: 'common.white' }}
            />
          </li>
        );
      })}
    </Box>
  );
}

export default TechStackList;
