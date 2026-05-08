/// <reference types="vitest"/>

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

export default defineConfig(({ mode }) => ({
  resolve: {
    alias: {
      '@apis': path.resolve(__dirname, 'src/apis'),
      '@hooks': path.resolve(__dirname, 'src/hooks'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@types': path.resolve(__dirname, 'src/types'),
      '@features': path.resolve(__dirname, 'src/features'),
      '@styles': path.resolve(__dirname, 'src/styles'),
      '@pages': path.resolve(__dirname, 'src/pages'),
      '@assets': path.resolve(__dirname, 'src/assets'),
      '@layouts': path.resolve(__dirname, 'src/layouts'),
      '@services': path.resolve(__dirname, 'src/services'),
      '@graphql': path.resolve(__dirname, 'src/graphql'),
    },
  },
  plugins: [react()],
  test:{
    environment: "jsdom",
    setupFiles: ['./src/tests/setup_tests.js'],
  },
  server: {
    host: '0.0.0.0',
    allowedHosts: [
      'sarha.lubresrl.local',
      'sarha.intrasrl.local',
      'sarha.tenantsrl.local',
      '192.168.1.13',
      
    ],
     // Proxy para redirigir las peticiones API a tu backend HTTP
    proxy: {
      '/api': {
        target: 'http://tenant.local:9000',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
    // https: {
    //   key: fs.readFileSync(path.resolve(__dirname, 'certs/key.pem')),
    //   cert: fs.readFileSync(path.resolve(__dirname, 'certs/cert.pem')),
    // },
  },
  build: {
    sourcemap: mode === 'development',
  },
  base: './',
}));