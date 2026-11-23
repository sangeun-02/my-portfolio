import SectionBlock from '../ui/section-block.jsx';

/** Home 의 Skill Tree 섹션 (다크 배경) */
function SkillSection() {
  return (
    <SectionBlock
      id="skills"
      label="03 · SKILL TREE"
      title="Skill Tree"
      description="여기는 Skill Tree 섹션입니다. 기술 스택을 트리나 프로그레스바로 시각화할 예정입니다."
      background="#141414"
      isDark
    />
  );
}

export default SkillSection;
