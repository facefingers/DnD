// Sorts a saved ability by where it came from, so the notes can show a section per source. The source is text the app
// saved in the Locale of that day, so every Locale's template is tried; anything else was learned in play.
import { t } from '../i18n/i18n.js';

const TEMPLATES = {
    race: ['creator.ability.sourceRace', 'creator.ability.sourceSubrace'],
    background: ['creator.ability.sourceBackground'],
    class: ['levelUp.source']
};

const escapeRegExp = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const patternOf = (key, locale) => new RegExp('^' + escapeRegExp(t(key, { name: '@@N@@', level: '@@L@@' }, locale))
    .replace('@@N@@', '(?<name>.+)').replace('@@L@@', '\\d+') + '$');

// classNames: the names a short "Rogue 1" source may start with.
function abilitySource(source, classNames = []) {
    if (typeof source !== 'string') return null;
    for (const [kind, keys] of Object.entries(TEMPLATES)) {
        for (const key of keys) for (const locale of ['ru', 'en']) {
            const match = patternOf(key, locale).exec(source);
            if (match) return { kind, name: match.groups.name };
        }
    }
    // The shorter wording of Rix's second copy (src/seed/rix-converted.js).
    const race = /^(.+) \(расовая\)$/.exec(source);
    if (race) return { kind: 'race', name: race[1] };
    const level = /^(.+) \d+$/.exec(source);
    if (level && classNames.includes(level[1])) return { kind: 'class', name: level[1] };
    return null;
}

export { abilitySource };
