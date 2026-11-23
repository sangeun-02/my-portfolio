import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages(https://{사용자명}.github.io/my-portfolio/) 배포를 위해 base 경로를 지정합니다.
export default defineConfig({
  base: '/my-portfolio/',
  plugins: [react()],
});
