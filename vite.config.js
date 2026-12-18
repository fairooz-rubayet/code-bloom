import { defineConfig } from 'vite';

// Use a relative base so the build works on GitHub Pages regardless of the
// repository name (project pages, user pages, or custom domains).
// If you prefer an absolute base, set it to '/<your-repo-name>/'.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false
  },
  server: {
    host: true
  }
});
