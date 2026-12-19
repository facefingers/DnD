// Stylesheets in the original cascade order (later files override earlier ones).
import './styles/style.css';
import './styles/style-variant2.css';
import './styles/style-updates.css';
import './styles/style-wizard.css';
import './styles/style-journal.css';
import './styles/style-stats.css';
import './styles/style-mobile.css';
import './styles/style-redesign.css';
import './styles/style-unslop.css';
import './styles/style-look.css';
import './themes/look-links.js';
import './pwa-register.js';

// The Rules Catalogs load first (top-level await in active-catalogs.js), so the feature modules
// are evaluated late: DOMContentLoaded may already have fired by the time they register their
// listeners. If it did, it is replayed once for them; otherwise the real event reaches them.
let featuresReady = false;
let missedEvent = false;
window.addEventListener('DOMContentLoaded', event => {
    if (event.isTrusted && !featuresReady) missedEvent = true;
}, true);

// Which version this build is: "dossier" or "terminal" (set by --mode, see .env.<mode> and vite.config.js).
// It is a build-time constant, so the other version's styles and scripts never reach this bundle.
const LOOK = import.meta.env.VITE_LOOK;
try { localStorage.setItem('dnd-look', LOOK); } catch { /* storage blocked */ }
// The look's stylesheet is a <link> in index.html (theme-<look>.css), so it is render-blocking and never flashes unthemed.
if (LOOK === 'dossier') import('./themes/dossier.js');

await import('./data/catalog/active-catalogs.js');
await import('./features.js');
featuresReady = true;

if (missedEvent) document.dispatchEvent(new Event('DOMContentLoaded'));

if (LOOK === 'terminal') await import('./theme/terminal.js');
