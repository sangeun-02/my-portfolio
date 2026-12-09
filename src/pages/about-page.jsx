import Box from '@mui/material/Box';
import AboutAccordion from '../components/about/about-accordion.jsx';
import ProfileCard from '../components/about/profile-card.jsx';
import SkillBoard from '../components/about/skill-board.jsx';
import SectionBlock from '../components/ui/section-block.jsx';
import { usePortfolio } from '../context/portfolio-context.js';

/** About Me 페이지: 프로필 카드 → 소개 글 → Skill */
function AboutPage() {
  const { aboutMeData, isEditable, updateSectionContent } = usePortfolio();

  return (
    <>
      <SectionBlock id="about-me" title="About Me">
        <ProfileCard basicInfo={aboutMeData.basicInfo} />
        <Box sx={{ mt: { xs: 5, md: 8 } }}>
          <AboutAccordion
            sections={aboutMeData.sections}
            isEditable={isEditable}
            onChange={updateSectionContent}
          />
        </Box>
      </SectionBlock>
      <SkillBoard />
    </>
  );
}

export default AboutPage;
