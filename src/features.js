// Evaluation order matters for DOMContentLoaded listeners: app.js (the sheet initialisation)
// registers its listener first, journal.js (which renders on DOMContentLoaded) afterwards.
// Static imports evaluate in order and all at once, so all listeners are registered together.
import './app.js';
import './spells/custom-content.js';
import './journal/journal.js';
import './characters/character-transfer.js';
import './bridge.js';
