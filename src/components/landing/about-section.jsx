import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { usePortfolio } from '../../context/portfolio-context.js';
import ProfileCard from '../about/profile-card.jsx';
import SectionBlock from '../ui/section-block.jsx';

const CLAMP_SX = {
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 3,
  overflow: 'hidden',
  wordBreak: 'keep-all',
  overflowWrap: 'anywhere',
};

/** Home 의 About 섹션: 소개 글 요약 + 프로필 카드 */
function AboutSection() {
  const { basicInfo, content } = usePortfolio().getHomeData();

  return (
    <SectionBlock id="about" title="About">
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 2fr) minmax(0, 1fr)' }, gap: 6, alignItems: 'start' }}>
        <Box>
          {content.map(({ id, title, summary }) => (
            <Box key={id} sx={{ mb: 5 }}>
              <Typography component="h3" sx={{ fontWeight: 700, mb: 1 }}>
                {title}
              </Typography>
              <Typography sx={CLAMP_SX}>{summary}</Typography>
            </Box>
          ))}
          <Button component={Link} to="/about" variant="contained">
            더 알아보기
          </Button>
        </Box>
        <ProfileCard basicInfo={basicInfo} isCompact />
      </Box>
    </SectionBlock>
  );
}

export default AboutSection;
