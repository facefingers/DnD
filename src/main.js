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
<<<<<<< HEAD
import './styles/theme-dossier.css';

// Theme hook: <html data-theme="..."> comes from localStorage 'dnd-theme'. Unset keeps the default look.
{
    const theme = localStorage.getItem('dnd-theme');
    if (theme) document.documentElement.dataset.theme = theme;
    if (theme === 'dossier') import('./themes/dossier.js');
}
=======
import './styles/theme-swiss.css';
import './theme-swiss.js';
>>>>>>> refs/heads/claude/theme-swiss-07a593

// The Rules Catalogs load first (top-level await in active-catalogs.js), so the feature modules
// are evaluated late: DOMContentLoaded may already have fired by the time they register their
// listeners. If it did, it is replayed once for them; otherwise the real event reaches them.
let featuresReady = false;
let missedEvent = false;
window.addEventListener('DOMContentLoaded', event => {
    if (event.isTrusted && !featuresReady) missedEvent = true;
}, true);

// Optional look, chosen by localStorage "dnd-theme". Unset or unknown keeps the default look.
// The theme sheet loads after the base styles and every rule in it is scoped to html[data-theme].
const theme = (() => { try { return localStorage.getItem('dnd-theme'); } catch { return null; } })();
if (theme === 'terminal') {
    document.documentElement.dataset.theme = theme;
    await import('./styles/theme-terminal.css');
}

await import('./data/catalog/active-catalogs.js');
await import('./features.js');
featuresReady = true;

if (missedEvent) document.dispatchEvent(new Event('DOMContentLoaded'));

if (theme === 'terminal') await import('./theme/terminal.js');
