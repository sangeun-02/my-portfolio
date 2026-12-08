import { PROFILE } from '../../utils/profile-content.js';
import StayTime from '../ui/stay-time.jsx';
import './hero.css';

/** Home 의 Hero 섹션: 큰 헤드라인 + 머문 시간 */
function HeroSection() {
  const { lines, sub } = PROFILE.hero;

  return (
    <section id="hero" className="hero">
      <div className="hero__main">
        <div>
          <p className="hero__who">
            {PROFILE.name} <span>{PROFILE.role}</span>
          </p>
          <h1 className="hero__title">
            {lines.map((line) => (
              <span key={line} className="hero__line">
                <span>{line}</span>
              </span>
            ))}
          </h1>
          <p className="hero__sub">{sub}</p>
        </div>
      </div>
      <div className="hero__meta">
        <p>
          머문 시간 <StayTime />
        </p>
        <p className="hero__scroll">(SCROLL)</p>
      </div>
    </section>
  );
}

export default HeroSection;
