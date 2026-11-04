/// <reference types="vitest"/>

import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const apiUrl = env.VITE_API_URL?.replace(/\/api\/?$/, '');

  return {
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
    test: {
      environment: 'jsdom',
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
      ...(apiUrl && {
        proxy: {
          '/api': {
            target: apiUrl,
            changeOrigin: true,
            secure: false,
          },
        },
      }),
    },
    build: {
      sourcemap: mode === 'development',
    },
    base: './',
  };
});