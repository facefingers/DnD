// Copies the landing page (landing/) to the site root (dist/), next to the two version builds.
import { cpSync, existsSync } from 'node:fs';

if (!existsSync('dist/dossier') || !existsSync('dist/terminal')) {
    console.error('Build both versions first: npm run build');
    process.exit(1);
}
cpSync('landing', 'dist', { recursive: true });
console.log('landing page copied to dist/');
