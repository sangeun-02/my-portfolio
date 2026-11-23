import SectionBlock from '../ui/section-block.jsx';

/** Home 의 Contact 섹션 (블루 푸터 배경) */
function ContactSection() {
  return (
    <SectionBlock
      id="contact"
      label="05 · CONTACT"
      title="Contact"
      description="여기는 Contact 섹션입니다. 연락처, SNS, 간단한 메시지 폼이 들어갈 예정입니다."
      background="var(--color-bg-footer)"
      isDark
    />
  );
}

export default ContactSection;
