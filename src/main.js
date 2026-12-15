// Stylesheets in the original cascade order (later files override earlier ones).
import './styles/style.css';
import './styles/style-variant2.css';
import './styles/style-updates.css';
import './styles/style-wizard.css';
import './styles/style-journal.css';
import './styles/style-stats.css';
import './styles/style-mobile.css';
import './styles/style-redesign.css';

// Evaluation order: script.js is evaluated first because custom-content.js imports it,
// then custom-content.js, journal.js, character-transfer.js. (Originally script, journal,
// custom-content; the two small modules only register independent listeners.)
import './legacy/custom-content.js';
import './legacy/journal.js';
import './legacy/character-transfer.js';
import './bridge.js';
