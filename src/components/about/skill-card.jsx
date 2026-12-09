import { memo, useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import LinearProgress from '@mui/material/LinearProgress';
import Slider from '@mui/material/Slider';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import SkillIcon from '../ui/skill-icon.jsx';

/**
 * 아이콘 + 기술명 + 숙련도 바. 화면에 들어오면 바가 차오릅니다.
 *
 * Props:
 * @param {object} skill - { id, icon, name, level, description, isMain } [Required]
 * @param {string} color - 카테고리 색 [Required]
 * @param {boolean} isEditable - 레벨 조절 표시 여부 [Required]
 * @param {function} onChange - (id, patch) => void [Required]
 *
 * Example usage:
 * <SkillCard skill={skill} color="#1f6feb" isEditable={false} onChange={updateSkill} />
 */
function SkillCard({ skill, color, isEditable, onChange }) {
  const { id, icon, name, level, description, isMain } = skill;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsVisible(true);
      observer.disconnect();
    });
    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <Box ref={ref} sx={{ p: 2.5, border: '1px solid var(--color-border)', minWidth: 0 }}>
      <Tooltip title={description} enterTouchDelay={0} describeChild arrow>
        <Box tabIndex={0}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
            <SkillIcon icon={icon} />
            <Typography component="h4" sx={{ fontWeight: 700, flexGrow: 1 }}>
              {name}
            </Typography>
            <Typography sx={{ fontFamily: 'var(--font-display)' }}>{level}%</Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={isVisible ? level : 0}
            aria-label={`${name} 숙련도`}
            sx={{
              height: 8,
              bgcolor: 'var(--color-border)',
              '& .MuiLinearProgress-bar': { bgcolor: color, transitionDuration: '0.9s' },
              '@media (prefers-reduced-motion: reduce)': { '& .MuiLinearProgress-bar': { transition: 'none' } },
            }}
          />
        </Box>
      </Tooltip>
      {isEditable && (
        <Box sx={{ mt: 1 }}>
          <Slider
            size="small"
            value={level}
            step={5}
            onChange={(_, value) => onChange(id, { level: value })}
            aria-label={`${name} 숙련도 조절`}
          />
          <FormControlLabel
            label="홈 대표"
            control={<Checkbox size="small" checked={Boolean(isMain)} onChange={(e) => onChange(id, { isMain: e.target.checked })} />}
          />
        </Box>
      )}
    </Box>
  );
}

export default memo(SkillCard);
