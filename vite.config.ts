import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    allowedHosts: [
      'lubresrl.local',
      'intrasrl.local',
      'tenant.local',
      '192.168.20.253',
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