import common from './ru/common.js';
import settings from './ru/settings.js';
import creator from './ru/creator.js';
import sheet from './ru/sheet.js';
import inventory from './ru/inventory.js';
import learned from './ru/learned.js';
import spells from './ru/spells.js';
import journal from './ru/journal.js';
import characters from './ru/characters.js';
import cards from './ru/cards.js';
import receipt from './ru/receipt.js';
import levelup from './ru/levelup.js';
import choices from './ru/choices.js';
import customRules from './ru/custom-rules.js';
import playtips from './ru/playtips.js';
import proficiencies from './ru/proficiencies.js';

// Russian is the default Locale and the fallback for any key missing elsewhere.
export const ru = {
    ...common,
    ...settings,
    ...creator,
    ...sheet,
    ...inventory,
    ...learned,
    ...spells,
    ...journal,
    ...characters,
    ...cards,
    ...receipt,
    ...levelup,
    ...choices,
    ...customRules,
    ...playtips,
    ...proficiencies,
};
