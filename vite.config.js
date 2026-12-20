import { defineConfig, loadEnv } from 'vite';
import { pwa } from './scripts/pwa-plugin.mjs';

// Two full versions share one codebase: `--mode dossier` and `--mode terminal` (see .env.<mode>).
// Each build lands in dist/<mode>, and the landing page in landing/ is copied to dist/ by scripts/build-landing.mjs.
// Relative base so the build works on GitHub Pages under /DnD/<mode>/ and anywhere else.
export default defineConfig(({ mode }) => {
  const look = loadEnv(mode, process.cwd(), 'VITE_').VITE_LOOK;
  return {
    base: './',
    build: {
      outDir: mode === 'dossier' || mode === 'terminal' ? `dist/${mode}` : 'dist/default',
      emptyOutDir: true,
    },
    plugins: [pwa(look), {
      // The look's stylesheet goes into <head> as a plain stylesheet link: render-blocking, so the page never
      // flashes unthemed, and only the chosen look's CSS reaches each build.
      name: 'look-stylesheet',
      transformIndexHtml: {
        order: 'pre',
        handler: () => [{ tag: 'link', attrs: { rel: 'stylesheet', href: `/src/styles/theme-${look}.css` }, injectTo: 'head' }],
      },
    }],
  };
});
