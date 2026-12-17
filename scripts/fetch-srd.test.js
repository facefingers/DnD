import { describe, expect, it } from 'vitest';
import { SPELLCASTING_CLASSES, buildRules2024, buildSpells, formatFiles, normalizeClass2014, normalizeEquipment, normalizeSpell } from './fetch-srd.mjs';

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

    it('normalizes a spell from either edition to the same shape', () => {
        const base = { index: 'light', name: 'Light', level: 0, school: { index: 'evocation' }, range: 'Touch', components: ['V', 'M'], material: 'a firefly', duration: '1 hour', concentration: false, ritual: false };
        const spell2014 = normalizeSpell({ ...base, casting_time: '1 action', desc: ['One.', 'Two.'], higher_level: [] });
        const spell2024 = normalizeSpell({ ...base, casting_time: 'Action', description: 'One.\n  Two.', higher_level: '' });
        expect(spell2014.description).toEqual(['One.', 'Two.']);
        expect(spell2024.description).toEqual(['One.', 'Two.']);
        expect(spell2014.higherLevel).toEqual([]);
        expect(Object.keys(spell2014)).toEqual(Object.keys(spell2024));
    });

    it('picks the main category of an equipment item in either edition', () => {
        const armor2014 = normalizeEquipment({ index: 'chain-mail', name: 'Chain Mail', equipment_category: { index: 'armor' }, armor_class: { base: 16, dex_bonus: false } });
        const weapon2024 = normalizeEquipment({ index: 'longsword', name: 'Longsword', equipment_categories: [{ index: 'martial-weapons' }, { index: 'weapons' }], damage: { damage_dice: '1d8', damage_type: { index: 'slashing' } } });
        expect(armor2014).toMatchObject({ category: 'armor', armorClass: { base: 16, dexBonus: false, maxBonus: null } });
        expect(weapon2024).toMatchObject({ category: 'weapon', damage: { dice: '1d8', type: 'slashing' } });
    });

    it('turns a 2014 class into ids and numbers, keeping nested equipment choices', () => {
        const ref = (kind, index) => ({ index, name: index, url: `/api/2014/${kind}/${index}` });
        const count = (index, n = 1) => ({ option_type: 'counted_reference', count: n, of: ref('equipment', index) });
        const structure = normalizeClass2014({
            hit_die: 10,
            saving_throws: [ref('ability-scores', 'str'), ref('ability-scores', 'con')],
            proficiencies: [ref('proficiencies', 'shields'), ref('proficiencies', 'saving-throw-str')],
            proficiency_choices: [{ choose: 2, from: { options: [{ item: ref('proficiencies', 'skill-athletics') }, { item: ref('proficiencies', 'skill-stealth') }] } }],
            starting_equipment: [{ equipment: ref('equipment', 'dagger'), quantity: 2 }],
            starting_equipment_options: [{
                choose: 1,
                from: {
                    option_set_type: 'options_array',
                    options: [
                        count('rapier'),
                        { option_type: 'multiple', items: [count('shield'), { option_type: 'choice', choice: { choose: 1, from: { option_set_type: 'equipment_category', equipment_category: ref('equipment-categories', 'martial-weapons') } } }] }
                    ]
                }
            }]
        });
        expect(structure).toEqual({
            hitDie: 10,
            savingThrows: ['str', 'con'],
            proficiencies: ['shields'],
            skillChoices: { choose: 2, from: ['athletics', 'stealth'] },
            startingEquipment: [{ item: 'dagger', count: 2 }],
            startingEquipmentChoices: [{
                choose: 1,
                from: [{ item: 'rapier', count: 1 }, { bundle: [{ item: 'shield', count: 1 }, { choice: { choose: 1, category: 'martial-weapons' } }] }]
            }]
        });
    });
});
