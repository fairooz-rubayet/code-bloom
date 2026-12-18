import { defineConfig } from 'vite';
import { resolve } from 'path';

// Use a relative base so the build works on GitHub Pages regardless of the
// repository name (project pages, user pages, or custom domains).
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        lavender: resolve(__dirname, 'lavender.html'),
        peach: resolve(__dirname, 'peach.html'),
        crimson: resolve(__dirname, 'crimson.html'),
        sun: resolve(__dirname, 'sun.html'),
        cyan: resolve(__dirname, 'cyan.html'),
        violet: resolve(__dirname, 'violet.html'),
        blush: resolve(__dirname, 'blush.html'),
        magenta: resolve(__dirname, 'magenta.html'),
        coral: resolve(__dirname, 'coral.html'),
        blue: resolve(__dirname, 'blue.html'),
        garden: resolve(__dirname, 'garden.html')
      }
    }
  },
  server: {
    host: true
  }
});
