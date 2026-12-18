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
import './styles/theme-swiss.css';
import './theme-swiss.js';

// The Rules Catalogs load first (top-level await in active-catalogs.js), so the feature modules
// are evaluated late: DOMContentLoaded may already have fired by the time they register their
// listeners. If it did, it is replayed once for them; otherwise the real event reaches them.
let featuresReady = false;
let missedEvent = false;
window.addEventListener('DOMContentLoaded', event => {
    if (event.isTrusted && !featuresReady) missedEvent = true;
}, true);

await import('./data/catalog/active-catalogs.js');
await import('./features.js');
featuresReady = true;

if (missedEvent) document.dispatchEvent(new Event('DOMContentLoaded'));
