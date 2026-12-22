import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // GitHub Pages project sites are served from /<repository-name>/.
  base: '/hybrid-workout-log/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [],
      manifest: {
        name: 'FORGE Training Log',
        short_name: 'FORGE',
        description: 'Private hybrid workout tracker',
        theme_color: '#101311',
        background_color: '#101311',
        display: 'standalone',
        start_url: '/hybrid-workout-log/',
        scope: '/hybrid-workout-log/',
        icons: [],
      },
    }),
  ],
});
