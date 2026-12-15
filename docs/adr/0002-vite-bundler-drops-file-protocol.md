# Build with Vite (plain JavaScript), giving up double-click `index.html`

The app was plain `<script>` tags in global scope so it could be opened from `file://`. To split `script.js` into ES modules and lazy-load rules data per Locale we use Vite with plain JavaScript (no framework, no TypeScript). Development is `npm run dev`; production is deployed to GitHub Pages from `main`. The "open the file in a browser" instruction in the README goes away. Frameworks and TypeScript were considered and deferred, so the restructure stays mechanical.
