import SectionBlock from '../ui/section-block.jsx';

/** Home 의 Hero 섹션 (블루 그라데이션 배경) */
function HeroSection() {
  return (
    <SectionBlock
      id="hero"
      title="Hero"
      description="준비 중입니다."
      background="linear-gradient(180deg, var(--color-primary-dark) 0%, var(--color-primary) 100%)"
      isDark
    />
  );
}

export default HeroSection;
