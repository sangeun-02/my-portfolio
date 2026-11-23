import HeroSection from '../components/landing/hero-section.jsx';
import AboutSection from '../components/landing/about-section.jsx';
import SkillSection from '../components/landing/skill-section.jsx';
import ProjectsSection from '../components/landing/projects-section.jsx';
import ContactSection from '../components/landing/contact-section.jsx';

/** Home 페이지: Hero → About Me → Skill Tree → Projects → Contact */
function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}

export default HomePage;
