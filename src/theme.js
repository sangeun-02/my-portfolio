import { createTheme } from '@mui/material/styles';

/**
 * 컬러 팔레트 디자인 시스템.md 의 색상을 MUI 테마에 반영합니다.
 * (MUI 가 색을 계산해야 하는 palette 값은 hex 로, 나머지는 index.css 의 CSS 변수를 사용합니다.)
 */
const theme = createTheme({
  palette: {
    primary: { main: '#191919', dark: '#090a0c', contrastText: '#ffffff' },
    secondary: { main: '#f4281f', contrastText: '#ffffff' },
  },
  typography: {
    fontFamily: 'var(--font-body)',
    h1: { fontFamily: 'var(--font-display)', fontWeight: 800, lineHeight: 1.1 },
    h2: { fontFamily: 'var(--font-display)', fontWeight: 800, lineHeight: 1.1 },
    body1: { lineHeight: 1.6 },
  },
  spacing: 8,
  components: {
    /* 모든 버튼은 알약 모양, 누르는 높이는 44px 이상 */
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999, minHeight: 44, paddingInline: 20 },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: 'var(--color-bg-primary)',
          color: 'var(--color-text-primary)',
        },
      },
    },
  },
});

export default theme;
