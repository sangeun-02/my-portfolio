import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import useMediaQuery from '@mui/material/useMediaQuery';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { PROFILE } from '../../utils/profile-content.js';
import { scrollToSection } from '../../utils/scroll-to-section.js';
import HeroActions from './hero-actions.jsx';
import HeroCircle from './hero-circle.jsx';
import './hero.css';

/** 모바일: 767px 이하, 태블릿: 768~1199px, 데스크톱: 1200px 이상, 낮은 가로 화면: 높이 500px 이하 */
const LAYOUTS = {
  /* 휴대폰을 눕힌 화면: 좌우 배치로 한 화면에 담습니다. */
  short: {
    textSize: 7,
    visualSize: 5,
    titleSize: '3rem',
    lineHeight: 1.2,
    px: 4,
    py: 1,
    gap: 2,
    ctaGap: 2.5,
    orbit: 'min(100%, 50svh)',
  },
  mobile: {
    textSize: 12,
    visualSize: 12,
    titleSize: 'clamp(2.75rem, 14vw, 3.75rem)',
    lineHeight: 1.25,
    px: 2.5,
    py: 3,
    gap: 4,
    ctaGap: 4,
    orbit: 'min(72vw, 300px, 27svh)',
  },
  tablet: {
    textSize: 7,
    visualSize: 5,
    titleSize: '4.75rem',
    lineHeight: 1.2,
    px: 4,
    py: 5,
    gap: 3,
    ctaGap: 5,
    orbit: 'min(100%, 380px, 60svh)',
  },
  desktop: {
    textSize: 7,
    visualSize: 5,
    titleSize: '6rem',
    lineHeight: 1.15,
    px: 3,
    py: 8,
    gap: 4,
    ctaGap: 6,
    orbit: 'min(100%, 440px, 60svh)',
  },
};

const useHeroLayout = () => {
  const isMobile = useMediaQuery('(max-width:767.95px)', { noSsr: true });
  const isDesktop = useMediaQuery('(min-width:1200px)', { noSsr: true });
  const isShort = useMediaQuery('(max-height:500px) and (orientation: landscape)', { noSsr: true });

  if (isShort) return { isMobile: false, ...LAYOUTS.short };
  if (isMobile) return { isMobile, ...LAYOUTS.mobile };
  return { isMobile, ...LAYOUTS[isDesktop ? 'desktop' : 'tablet'] };
};

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** 마우스 위치(-0.5 ~ 0.5)를 CSS 변수로 넘겨 원이 살짝 따라 움직이게 합니다. */
const followPointer = (event) => {
  if (event.pointerType !== 'mouse' || prefersReducedMotion()) return;

  const { currentTarget: hero, clientX, clientY } = event;
  const box = hero.getBoundingClientRect();
  hero.style.setProperty('--mx', ((clientX - box.left) / box.width - 0.5).toFixed(3));
  hero.style.setProperty('--my', ((clientY - box.top) / box.height - 0.5).toFixed(3));
};

/** Home 의 Hero 섹션: 한 문장 + 마침표 자리의 빨간 원 + 큰 빨간 원 */
function HeroSection() {
  const { lines } = PROFILE.hero;
  const layout = useHeroLayout();
  const { isMobile } = layout;

  return (
    <section id="hero" className="hero" onPointerMove={followPointer}>
      <Container maxWidth="lg" sx={{ flex: 1, display: 'flex', alignItems: 'center', px: layout.px, py: layout.py }}>
        <Grid
          container
          rowSpacing={layout.gap}
          columnSpacing={isMobile ? 0 : layout.gap}
          sx={{ width: '100%', alignItems: 'center' }}
        >
          {/* 모바일은 원 → 글 순서의 세로 배치 */}
          <Grid size={layout.textSize} sx={{ order: isMobile ? 2 : 1 }}>
            <Box component="h1" className="hero__title" sx={{ fontSize: layout.titleSize, lineHeight: layout.lineHeight }}>
              {lines.map((line, index) => (
                <span key={line} className="hero__line">
                  <span>
                    {line}
                    {index === lines.length - 1 && <i className="hero__dot" aria-hidden="true" />}
                  </span>
                </span>
              ))}
            </Box>
            <HeroActions isStacked={isMobile} spacingTop={layout.ctaGap} />
          </Grid>
          <Grid size={layout.visualSize} sx={{ order: isMobile ? 1 : 2, display: 'flex', justifyContent: 'center' }}>
            <Box className="hero__visual" sx={{ width: layout.orbit }}>
              <HeroCircle />
            </Box>
          </Grid>
        </Grid>
      </Container>
      <Box
        component="button"
        type="button"
        className="hero__scroll"
        onClick={() => scrollToSection('projects')}
        aria-label="아래로 이동"
        sx={{ width: 48, height: 48 }}
      >
        <KeyboardArrowDownIcon fontSize="large" />
      </Box>
    </section>
  );
}

export default HeroSection;
