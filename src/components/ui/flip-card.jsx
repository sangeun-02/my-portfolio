import { useState } from 'react';
import './flip-card.css';

/**
 * 누르면 뒤집히는 카드. button 이라 Enter, Space 로도 뒤집힙니다.
 *
 * Props:
 * @param {ReactNode} front - 앞면 내용 (span 으로 구성) [Required]
 * @param {ReactNode} back - 뒷면 내용 (span 으로 구성) [Required]
 *
 * Example usage:
 * <FlipCard front={<span>영화</span>} back={<span>장면 전환</span>} />
 */
function FlipCard({ front, back }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <button
      type="button"
      className="flip-card"
      aria-pressed={isFlipped}
      onClick={() => setIsFlipped((prev) => !prev)}
    >
      <span className="flip-card__inner">
        <span className="flip-card__face" aria-hidden={isFlipped}>
          {front}
        </span>
        <span className="flip-card__face flip-card__face--back" aria-hidden={!isFlipped}>
          {back}
        </span>
      </span>
    </button>
  );
}

export default FlipCard;
