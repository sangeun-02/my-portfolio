import AboutSection from '../components/landing/about-section.jsx';
import SkillSection from '../components/landing/skill-section.jsx';

/** About Me 페이지: Home 의 About, Skill 섹션을 그대로 보여줍니다. */
function AboutPage() {
  return (
    <>
      <AboutSection />
      <SkillSection />
    </>
  );
}

export default AboutPage;
