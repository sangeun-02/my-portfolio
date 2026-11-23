import SectionBlock from '../ui/section-block.jsx';

/** Home 의 Projects 섹션 (퍼플 그라데이션 배경) */
function ProjectsSection() {
  return (
    <SectionBlock
      id="projects"
      label="04 · PROJECTS"
      title="Projects"
      description="여기는 Projects 섹션입니다. 대표작 썸네일 3-4개와 '더 보기' 버튼이 들어갈 예정입니다."
      background="linear-gradient(180deg, var(--color-bg-gradient-start) 0%, var(--color-bg-gradient-end) 100%)"
      isDark
    />
  );
}

export default ProjectsSection;
