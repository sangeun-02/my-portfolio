import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';

/** 새 탭이 열리거나 화면이 바뀌는 동안 로딩 표시를 유지하는 시간 */
const FEEDBACK_MS = 900;

/**
 * 클릭하면 잠깐 로딩 표시를 보여주는 링크 버튼
 *
 * Props:
 * @param {ReactNode} children - 버튼 글자 [Required]
 * @param {string} href - 새 탭으로 열 외부 주소 [Optional, href 와 to 중 하나는 필수]
 * @param {string} to - 이동할 내부 경로 [Optional]
 * @param {ReactNode} startIcon - 글자 앞 아이콘 [Optional]
 * @param {string} variant - MUI 버튼 모양 [Optional, 기본값: 'outlined']
 *
 * Example usage:
 * <ActionButton href="https://github.com" variant="contained">GitHub</ActionButton>
 */
function ActionButton({ children, href, to, startIcon, variant = 'outlined' }) {
  const [isLoading, setIsLoading] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = () => {
    setIsLoading(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setIsLoading(false), FEEDBACK_MS);
  };

  const linkProps = href
    ? { href, target: '_blank', rel: 'noopener noreferrer' }
    : { component: Link, to };

  return (
    <Button
      {...linkProps}
      variant={variant}
      disableElevation
      startIcon={startIcon}
      loading={isLoading}
      loadingPosition={startIcon ? 'start' : 'center'}
      onClick={handleClick}
      sx={{ minHeight: 44, textTransform: 'none', fontWeight: 700 }}
    >
      {children}
    </Button>
  );
}

export default ActionButton;
