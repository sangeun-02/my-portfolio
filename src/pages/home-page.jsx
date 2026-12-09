import HeroSection from '../components/landing/hero-section.jsx';
import AboutSection from '../components/landing/about-section.jsx';
import SkillSection from '../components/landing/skill-section.jsx';
import ProjectsSection from '../components/landing/projects-section.jsx';
import ContactSection from '../components/landing/contact-section.jsx';

/** Home 페이지: Hero → Projects → About Me → Skill → Contact */
function HomePage() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <SkillSection />
      <ContactSection />
    </>
  );
}

export default HomePage;
