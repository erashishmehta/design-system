import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';

const externalPackages = [
  'react',
  'react-dom',
  'styled-components',
  '@mui/material',
  '@mui/styled-engine-sc'
];

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@mui/styled-engine': '@mui/styled-engine-sc',
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs')
    },
    rollupOptions: {
      external: (id) =>
        externalPackages.some(
          (packageName) => id === packageName || id.startsWith(`${packageName}/`)
        )
    }
  }
});
