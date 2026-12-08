import { useStayTime } from '../../hooks/use-stay-time.js';
import { formatDuration } from '../../utils/format-duration.js';

/**
 * 머문 시간 숫자. 1초마다 이 부분만 다시 그립니다.
 *
 * Example usage:
 * <StayTime />
 */
function StayTime() {
  return <span style={{ fontVariantNumeric: 'tabular-nums' }}>{formatDuration(useStayTime())}</span>;
}

export default StayTime;
