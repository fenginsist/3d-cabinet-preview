import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Build output: docs/index.html is a completely self-contained page (JS, CSS and
// the GLB model are all inlined). `docs/` is GitHub Pages' standard publishing
// folder (branch deploys only allow `/` or `/docs`), so it can be served directly
// via "Deploy from a branch → main → /docs". Project docs live in `document/`.
export default defineConfig({
  base: './',
  plugins: [viteSingleFile({ removeViteModuleLoader: true })],
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 4173 },
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
    chunkSizeWarningLimit: 12_000,
  },
});
