import SectionBlock from '../ui/section-block.jsx';

/** Home 의 Hero 섹션 (블루 그라데이션 배경) */
function HeroSection() {
  return (
    <SectionBlock
      id="hero"
      label="01 · HERO"
      title="Hero"
      description="여기는 Hero 섹션입니다. 메인 비주얼, 이름, 간단 소개가 들어갈 예정입니다."
      background="linear-gradient(180deg, var(--color-primary-dark) 0%, var(--color-primary) 100%)"
      isDark
    />
  );
}

export default HeroSection;
