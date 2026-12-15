import { describe, expect, it } from 'vitest';
import { SPELLCASTING_CLASSES, buildRules2024, buildSpells, formatFiles } from './fetch-srd.mjs';

// A tiny fake of the 5e-database API.
const entry = (kind, index, extra = {}) => ({ index, name: index.toUpperCase(), url: `/api/2024/${kind}/${index}`, ...extra });
const data = {
    '/api/2024/classes': { results: [entry('classes', 'wizard')] },
    '/api/2024/classes/wizard': entry('classes', 'wizard'),
    '/api/2024/species': { results: [entry('species', 'elf')] },
    '/api/2024/species/elf': entry('species', 'elf', { traits: [{ index: 'trance' }] }),
    '/api/2024/backgrounds': { results: [entry('backgrounds', 'sage')] },
    '/api/2024/backgrounds/sage': entry('backgrounds', 'sage'),
    '/api/2024/feats': { results: [entry('feats', 'alert')] },
    '/api/2024/feats/alert': entry('feats', 'alert'),
    '/api/2024/traits': { results: [entry('traits', 'rage'), entry('traits', 'trance')] },
    '/api/2024/traits/rage': entry('traits', 'rage'),
    '/api/2024/traits/trance': entry('traits', 'trance')
};
for (const classIndex of SPELLCASTING_CLASSES) {
    for (const edition of ['2014', '2024']) {
        data[`/api/${edition}/classes/${classIndex}/spells`] = { results: [{ index: 'light', name: 'Light', level: 0, url: `/api/${edition}/spells/light` }] };
    }
}
const fakeApi = async path => { if (!(path in data)) throw new Error(`unexpected ${path}`); return data[path]; };

describe('fetch-srd generator', () => {
    it('keeps whole objects and only the traits a species refers to', async () => {
        const { rules } = await buildRules2024(fakeApi);
        expect(rules.classes.map(c => c.index)).toEqual(['wizard']);
        expect(rules.traits.map(t => t.index)).toEqual(['trance']);
    });

    it('lists spells per spellcasting class as index, name and level only', async () => {
        const { spells } = await buildRules2024(fakeApi);
        expect(Object.keys(spells)).toEqual(SPELLCASTING_CLASSES);
        expect(spells.wizard).toEqual([{ index: 'light', name: 'Light', level: 0 }]);
    });

    it('is deterministic', async () => {
        const make = async () => formatFiles(await buildRules2024(fakeApi), await buildSpells('2014', fakeApi));
        const first = await make();
        expect(await make()).toEqual(first);
        expect(Object.keys(first)).toEqual(['2024/en/rules-2024.js', '2024/en/spells.js', '2014/en/spells.js']);
        expect(first['2024/en/rules-2024.js']).toMatch(/^export const RULES_2024 = /);
    });
});
