import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Build output: site/index.html is a completely self-contained page (JS, CSS and
// the GLB model are all inlined). The `site/` folder is the published website and
// can be served directly by GitHub Pages ("Deploy from a branch → main → /site")
// or uploaded by the deploy-pages workflow. Project docs live in `document/`.
export default defineConfig({
  base: './',
  plugins: [viteSingleFile({ removeViteModuleLoader: true })],
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 4173 },
  build: {
    outDir: 'site',
    emptyOutDir: true,
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
    chunkSizeWarningLimit: 12_000,
  },
});
