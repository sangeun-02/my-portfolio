/** 글자가 따라가는 원 (중심 550,620 / 반지름 400) */
const RING_PATH = 'M 150 620 a 400 400 0 1 1 800 0 a 400 400 0 1 1 -800 0';

/**
 * 회전하기 전 카드 앞면의 표지: 빨간 원 둘레를 글자 고리가 돕니다.
 * 바깥 묶음(sc-cover__spin)은 스크롤에 맞춰, 안쪽 묶음(sc-cover__drift)은 가만히 있어도 천천히 돕니다.
 *
 * Example usage:
 * <CoverFace />
 */
function CoverFace() {
  return (
    <svg className="sc-cover" viewBox="0 0 1100 1300" role="presentation">
      <circle cx="550" cy="620" r="250" className="sc-cover__dot" />
      <circle cx="550" cy="620" r="330" className="sc-cover__line" />
      <g className="sc-cover__spin">
        <g className="sc-cover__drift">
          <path id="sc-cover-ring" d={RING_PATH} fill="none" />
          <text className="sc-cover__ring">
            <textPath href="#sc-cover-ring" textLength="2505" lengthAdjust="spacing">
              SELECTED WORKS · SELECTED WORKS ·
            </textPath>
          </text>
        </g>
      </g>
      <text x="70" y="108" className="sc-cover__name">KIM SANGEUN</text>
      <text x="70" y="1230" className="sc-cover__small">UI/UX · WEB DESIGN</text>
      <text x="1030" y="1230" textAnchor="end" className="sc-cover__small">SCROLL</text>
    </svg>
  );
}

export default CoverFace;
