/** id 가 같은 섹션까지 부드럽게 이동합니다. '움직임 줄이기' 설정에서는 바로 이동합니다. */
export const scrollToSection = (id) => {
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: isReduced ? 'auto' : 'smooth' });
};
