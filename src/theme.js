import { createTheme } from '@mui/material/styles';

/**
 * 컬러 팔레트 디자인 시스템.md 의 색상을 MUI 테마에 반영합니다.
 * (MUI 가 색을 계산해야 하는 palette 값은 hex 로, 나머지는 index.css 의 CSS 변수를 사용합니다.)
 */
const theme = createTheme({
  palette: {
    primary: {
      main: '#0070cc',
      light: '#3fa9f5',
      dark: '#003791',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#4a2e9c',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#ffc800',
      contrastText: '#1a1a1a',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 800, lineHeight: 1.2 },
    h2: { fontWeight: 700, lineHeight: 1.3 },
    body1: { lineHeight: 1.6 },
  },
  spacing: 8,
  components: {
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
