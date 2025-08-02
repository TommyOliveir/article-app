import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr({
      // svgr options: https://react-svgr.com/docs/options/
      svgrOptions: { exportType: 'default', ref: true, svgo: false, titleProp: true },
      include: '**/*.svg',
    }),
  ],
  resolve: {
    alias: {
      src: '/src',
      config: '/src/config',
      assets: '/src/assets',
      store: '/src/store',
      routes: '/src/routes',
      utils: '/src/utils',
      styles: '/src/styles',
      pages: '/src/pages',
      hooks: '/src/hooks',
      components: '/src/components',
      test: '/src/test',
    },
  },
});
