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
// Optional looks. Every rule in these sheets is scoped to html[data-theme="..."], so they stay inert unless chosen.
import './styles/theme-dossier.css';
import './styles/theme-swiss.css';
import './theme-swiss.js';
import './themes/switcher.js';

// The Rules Catalogs load first (top-level await in active-catalogs.js), so the feature modules
// are evaluated late: DOMContentLoaded may already have fired by the time they register their
// listeners. If it did, it is replayed once for them; otherwise the real event reaches them.
let featuresReady = false;
let missedEvent = false;
window.addEventListener('DOMContentLoaded', event => {
    if (event.isTrusted && !featuresReady) missedEvent = true;
}, true);

// Optional look, chosen in Settings and stored in localStorage "dnd-theme" (dossier, swiss, terminal).
// Unset or unknown keeps the default look. Keep this block after the listener above: the terminal
// theme awaits its stylesheet here, and doing that earlier leaves the sheet uninitialised.
const theme = (() => { try { return localStorage.getItem('dnd-theme'); } catch { return null; } })();
if (theme === 'dossier' || theme === 'swiss' || theme === 'terminal') document.documentElement.dataset.theme = theme;
if (theme === 'dossier') import('./themes/dossier.js');
if (theme === 'terminal') await import('./styles/theme-terminal.css');

await import('./data/catalog/active-catalogs.js');
await import('./features.js');
featuresReady = true;

if (missedEvent) document.dispatchEvent(new Event('DOMContentLoaded'));

if (theme === 'terminal') await import('./theme/terminal.js');
