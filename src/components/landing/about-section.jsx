import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { PROFILE } from '../../utils/profile-content.js';
import FlipCard from '../ui/flip-card.jsx';
import SectionBlock from '../ui/section-block.jsx';

const LABEL_SX = { fontFamily: 'var(--font-display)', fontSize: '0.875rem', mb: 1.5 };

/** Home 의 About 섹션: 가치관 → 시작 계기 → 취미 → 목표 */
function AboutSection() {
  const { value, story, hobbies, goal } = PROFILE.about;

  return (
    <SectionBlock id="about" title="About">
      <Typography
        component="p"
        sx={{ fontSize: 'clamp(1.75rem, 4.5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.35, wordBreak: 'keep-all', maxWidth: '16em' }}
      >
        {value}
      </Typography>

      {story && (
        <Box sx={{ mt: { xs: 6, md: 10 }, display: 'grid', gridTemplateColumns: { md: '1fr 2fr' }, gap: 2 }}>
          <Typography component="h3" sx={LABEL_SX}>
            START
          </Typography>
          <Typography sx={{ whiteSpace: 'pre-line', wordBreak: 'keep-all' }}>{story}</Typography>
        </Box>
      )}

      <Box sx={{ mt: { xs: 6, md: 10 } }}>
        <Typography component="h3" sx={LABEL_SX}>
          OFF THE SCREEN
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))' }, gap: 2 }}>
          {hobbies.map(({ name, link }) => (
            <FlipCard
              key={name}
              front={
                <>
                  <span className="flip-card__title">{name}</span>
                  <span className="flip-card__hint">눌러서 뒤집기</span>
                </>
              }
              back={
                <>
                  <span className="flip-card__hint">{name}에서 배운 것</span>
                  <span>{link}</span>
                </>
              }
            />
          ))}
        </Box>
      </Box>

      <Box sx={{ mt: { xs: 6, md: 10 }, display: 'grid', gridTemplateColumns: { md: '1fr 2fr' }, gap: 2 }}>
        <Typography component="h3" sx={LABEL_SX}>
          NEXT
        </Typography>
        <Typography sx={{ wordBreak: 'keep-all' }}>{goal}</Typography>
      </Box>
    </SectionBlock>
  );
}

export default AboutSection;
