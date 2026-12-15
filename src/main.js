// Stylesheets in the original cascade order (later files override earlier ones).
import './styles/style.css';
import './styles/style-variant2.css';
import './styles/style-updates.css';
import './styles/style-wizard.css';
import './styles/style-journal.css';
import './styles/style-stats.css';
import './styles/style-mobile.css';
import './styles/style-redesign.css';

// Evaluation order matters for DOMContentLoaded listeners: app.js (the sheet initialisation)
// registers its listener first, journal.js (which renders on DOMContentLoaded) afterwards.
import './app.js';
import './spells/custom-content.js';
import './journal/journal.js';
import './characters/character-transfer.js';
import './bridge.js';
