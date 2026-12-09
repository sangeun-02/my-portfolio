import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { usePortfolio } from '../../context/portfolio-context.js';
import SectionBlock from '../ui/section-block.jsx';
import SkillIcon from '../ui/skill-icon.jsx';

/** Home 의 Skill 섹션: 대표 스킬 4개 */
function SkillSection() {
  const { skills } = usePortfolio().getHomeData();

  return (
    <SectionBlock id="skills" title="Skill" background="var(--color-surface)">
      <Box
        component="ul"
        sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' }, gap: 2 }}
      >
        {skills.map(({ id, icon, name }) => (
          <Box component="li" key={id} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 4, px: 1, bgcolor: 'var(--color-bg-primary)' }}>
            <SkillIcon icon={icon} size={48} />
            <Typography sx={{ fontWeight: 700, textAlign: 'center', overflowWrap: 'anywhere' }}>{name}</Typography>
          </Box>
        ))}
      </Box>
      <Button component={Link} to="/about" variant="outlined" sx={{ mt: 4 }}>
        전체 스킬 보기
      </Button>
    </SectionBlock>
  );
}

export default SkillSection;
