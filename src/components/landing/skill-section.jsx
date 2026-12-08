import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { PROFILE } from '../../utils/profile-content.js';
import FlipCard from '../ui/flip-card.jsx';
import SectionBlock from '../ui/section-block.jsx';

/** Home 의 Skill 섹션: 누르면 하는 일과 수준이 보이는 카드 */
function SkillSection() {
  return (
    <SectionBlock id="skills" title="Skill" background="var(--color-surface)">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(5, minmax(0, 1fr))' },
          gap: 2,
        }}
      >
        {PROFILE.skills.map(({ name, work, level }) => (
          <FlipCard
            key={name}
            front={
              <>
                <span className="flip-card__title">{name}</span>
              </>
            }
            back={
              <>
                <span>{work}</span>
                <span className="flip-card__title">{level}</span>
              </>
            }
          />
        ))}
      </Box>
      <Typography sx={{ mt: 3, fontSize: '0.875rem', color: 'var(--color-text-secondary)', wordBreak: 'keep-all' }}>
        카드를 누르면 하는 일과 수준이 보입니다. {PROFILE.skillLevelNote}
      </Typography>
    </SectionBlock>
  );
}

export default SkillSection;
