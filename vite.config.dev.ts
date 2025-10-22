import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: 'dist/stats.html',
      open: false, // 자동으로 열지 않음
      gzipSize: true,
      brotliSize: true,
    })
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            if (id.includes('react')) return 'vendor-react';
            return 'vendor';
          }
          
          // 🎯 vite-glob-eager 컴포넌트들을 각각 별도 청크로 분리
          if (id.includes('vite-glob-eager/Button.tsx')) {
            return 'eager-button';
          }
          if (id.includes('vite-glob-eager/Input.tsx')) {
            return 'eager-input';
          }
          if (id.includes('vite-glob-eager/LargeComponent1.tsx')) {
            return 'large-component-1';
          }
          if (id.includes('vite-glob-eager/LargeComponent2.tsx')) {
            return 'large-component-2';
          }
          
          // 🔥 vite-glob-eager의 index.tsx는 로더만 포함하도록
          if (id.includes('vite-glob-eager/index.tsx')) {
            return 'vite-glob-eager-loader';
          }
          
          // 기타 컴포넌트 그룹
          if (id.includes('re-export')) return 'components-re-export';
          if (id.includes('glob-export') && !id.includes('vite-glob')) return 'components-glob-export';
          if (id.includes('vite-glob') && !id.includes('eager')) return 'components-vite-glob';
          
          return undefined;
        }
      }
    },
    sourcemap: true,
    minify: false, // 미니파이 비활성화로 코드 분석 용이하게
    
    // 🎯 청크 크기 제한을 낮춰서 작은 컴포넌트도 분리되도록
    chunkSizeWarningLimit: 1000
  }
})