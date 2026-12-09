import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { usePortfolio } from '../../context/portfolio-context.js';
import { groupByCategory, sortByLevel } from '../../utils/portfolio-logic.js';
import { CATEGORY_COLORS } from '../../utils/skill-presets.js';
import SectionBlock from '../ui/section-block.jsx';
import AddSkillButton from './add-skill-button.jsx';
import SkillCard from './skill-card.jsx';

/** About Me 의 스킬 섹션: 카테고리별 1·2·3열 */
function SkillBoard() {
  const { aboutMeData, isEditable, updateSkill, addSkill, resetEdits } = usePortfolio();
  const [isSorted, setIsSorted] = useState(false);
  const { skills } = aboutMeData;

  return (
    <SectionBlock id="skill-board" title="Skill" background="var(--color-bg-primary)">
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, mb: 4 }}>
        <FormControlLabel
          label="숙련도 높은 순"
          control={<Switch checked={isSorted} onChange={(e) => setIsSorted(e.target.checked)} />}
          sx={{ mr: 'auto' }}
        />
        {isEditable && (
          <>
            <AddSkillButton skills={skills} onAdd={addSkill} />
            <Button color="secondary" onClick={() => window.confirm('이 브라우저에 저장한 글과 스킬 수정을 모두 지울까요?') && resetEdits()}>
              수정 지우기
            </Button>
          </>
        )}
      </Box>

      {groupByCategory(skills).map(([category, list]) => {
        const color = CATEGORY_COLORS[category] ?? 'var(--color-text-primary)';

        return (
          <Box key={category} sx={{ mb: 5 }}>
            <Typography component="h3" sx={{ fontWeight: 700, mb: 2, pl: 1.5, borderLeft: `6px solid ${color}` }}>
              {category}
            </Typography>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' },
                gap: 2,
              }}
            >
              {(isSorted ? sortByLevel(list) : list).map((skill) => (
                <SkillCard key={skill.id} skill={skill} color={color} isEditable={isEditable} onChange={updateSkill} />
              ))}
            </Box>
          </Box>
        );
      })}
    </SectionBlock>
  );
}

export default SkillBoard;
