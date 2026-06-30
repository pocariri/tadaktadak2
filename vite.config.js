import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 서버/DB 없는 순수 클라이언트 앱. Vite 개발 서버 + 정적 빌드만 사용한다.
export default defineConfig({
  plugins: [react()],
  server: { open: true },
})
