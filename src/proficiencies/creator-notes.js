// The Character creator used to copy race, class and background facts into the free notes.
// Those facts now live in their own places, so the copies are taken out, once per Character.
import { ru } from '../i18n/locales/ru.js';
import { en } from '../i18n/locales/en.js';

const KINDS = ['race', 'raceWithSubrace', 'racialBonuses', 'alignment', 'backgroundSkills', 'class', 'classSkills', 'startingSpells', 'tools', 'languages', 'feature'];

const pattern = template => new RegExp(`^${template.split(/\{\w+\}/)
    .map(part => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('([\\s\\S]*?)')}$`);

const PATTERNS = KINDS.flatMap(kind => [ru, en].map(dictionary => ({ kind, regex: pattern(dictionary[`creator.note.${kind}`]) })));

// { kept, removed, tools }: `tools` is what the removed tool note listed.
function splitCreatorNotes(notes) {
    const kept = [];
    const removed = [];
    let tools = [];
    for (const note of notes) {
        const match = PATTERNS.map(({ kind, regex }) => ({ kind, found: regex.exec(note.text || '') })).find(one => one.found);
        if (!match) { kept.push(note); continue; }
        removed.push(note);
        if (match.kind === 'tools') tools = match.found[1].split(', ').filter(Boolean);
    }
    return { kept, removed, tools };
}

export { splitCreatorNotes };
