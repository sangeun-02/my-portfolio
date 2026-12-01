import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Header from './components/common/header.jsx';
import HomePage from './pages/home-page.jsx';

/** 첫 화면(Home)에 필요 없는 페이지는 방문할 때 불러옵니다. */
const AboutPage = lazy(() => import('./pages/about-page.jsx'));
const ProjectsPage = lazy(() => import('./pages/projects-page.jsx'));
const ProjectDetailPage = lazy(() => import('./pages/project-detail-page.jsx'));

const PAGE_FALLBACK = (
  <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
    <CircularProgress aria-label="화면 불러오는 중" />
  </Box>
);

/** 라우팅 구조: / (Home), /about (About Me), /projects (Projects), /projects/:projectId (상세) */
function App() {
  const { pathname } = useLocation();

  /** 페이지를 옮기면 맨 위부터 보여줍니다. (Home 의 '더 보기' 처럼 아래에서 이동하는 경우) */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Box component="main" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Suspense fallback={PAGE_FALLBACK}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
          </Routes>
        </Suspense>
      </Box>
    </Box>
  );
}

export default App;
