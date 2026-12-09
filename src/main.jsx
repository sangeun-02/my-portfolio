import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import '@fontsource/archivo/400.css';
import '@fontsource/archivo/800.css';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import App from './App.jsx';
import PortfolioProvider from './context/portfolio-provider.jsx';
import theme from './theme.js';
import './index.css';

/** GitHub Pages 에서 새로고침해도 404 가 나지 않도록 HashRouter 를 사용합니다. */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <HashRouter>
        <PortfolioProvider>
          <App />
        </PortfolioProvider>
      </HashRouter>
    </ThemeProvider>
  </React.StrictMode>,
);
