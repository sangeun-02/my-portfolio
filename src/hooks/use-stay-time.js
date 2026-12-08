import { useEffect, useState } from 'react';

/** 사이트를 처음 연 시각. 페이지를 옮겨 다녀도 유지됩니다. */
const STARTED_AT = Date.now();

/**
 * 방문자가 머문 시간(ms)을 1초마다 알려줍니다.
 * 간격을 더하지 않고 시각의 차이로 계산해, 다른 탭에 다녀와도 정확합니다.
 */
export function useStayTime() {
  const [elapsed, setElapsed] = useState(() => Date.now() - STARTED_AT);

  useEffect(() => {
    const timer = setInterval(() => setElapsed(Date.now() - STARTED_AT), 1000);
    return () => clearInterval(timer);
  }, []);

  return elapsed;
}
