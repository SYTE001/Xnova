import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    // Keep illustrations as standalone SVG files for easy user replacement
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        legacyAgency: resolve(import.meta.dirname, 'agency-os.html'),
        legacyMusic: resolve(import.meta.dirname, 'gmusic.html'),
        agencyOs: resolve(import.meta.dirname, 'agency-os/index.html'),
        gmusic: resolve(import.meta.dirname, 'gmusic/index.html'),
      },
    },
  },
  server: {
    port: 3000,
    open: false,
  },
});
