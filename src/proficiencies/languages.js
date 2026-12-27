// Which languages a Character speaks: the fixed ones of the race and the picks on top of them.
import { RACE_STRUCTURE } from '../data/catalog/2014/race-structure.js';
import { BACKGROUND_STRUCTURE } from '../data/catalog/2014/background-structure.js';

// Standard first, then exotic.
const LANGUAGES = ['common', 'dwarvish', 'elvish', 'giant', 'gnomish', 'goblin', 'halfling', 'orc',
    'abyssal', 'celestial', 'draconic', 'deep-speech', 'infernal', 'primordial', 'sylvan', 'undercommon'];

// In 2024 every species speaks Common and picks two more.
const fixedLanguages = (edition, race) => (edition === '2024' ? ['common'] : RACE_STRUCTURE[race]?.languages || ['common']);

const languageChoices = (edition, race, background) => (edition === '2024' ? 2
    : (RACE_STRUCTURE[race]?.languageChoices || 0) + (BACKGROUND_STRUCTURE[background]?.languages || 0));

// A Character made before languages were recorded speaks at least the fixed ones.
// The first Rix sheet was written by hand: his languages are in its text, not in the record.
const languagesOf = character => character.languages
    || (String(character.id).startsWith('rix-tabaxi') ? ['common', 'elvish', 'sylvan']
        : fixedLanguages(character.edition || '2014', character.race));

export { LANGUAGES, fixedLanguages, languageChoices, languagesOf };
