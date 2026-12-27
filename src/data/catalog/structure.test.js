import { describe, expect, it } from 'vitest';
import { loadCatalog } from './catalog.js';
import { loadEquipment, loadSpellDetails } from './reference.js';
import { loadStructure } from './structure.js';

const SKILLS = [
    'acrobatics', 'animal-handling', 'arcana', 'athletics', 'deception', 'history', 'insight', 'intimidation', 'investigation',
    'medicine', 'nature', 'perception', 'performance', 'persuasion', 'religion', 'sleight-of-hand', 'stealth', 'survival'
];
const ABILITIES = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
// Proficiency ids that are not catalog items: armor and weapon groups, and the vehicle proficiency.
const PROFICIENCY_GROUPS = ['light-armor', 'medium-armor', 'heavy-armor', 'all-armor', 'shields', 'simple-weapons', 'martial-weapons', 'land-vehicles', 'water-vehicles'];

const LOCALES = ['ru', 'en'];

async function setup() {
    const [structure, equipment, spells] = await Promise.all([loadStructure('2014'), loadEquipment('2014', 'en'), loadSpellDetails('2014', 'en')]);
    const catalogs = Object.fromEntries(await Promise.all(LOCALES.map(async locale => [locale, await loadCatalog('2014', locale)])));
    const itemIds = new Set(equipment.data.map(item => item.index));
    const categoryIds = new Set(equipment.data.flatMap(item => item.categories));
    return { structure, itemIds, categoryIds, spellIds: new Set(Object.keys(spells.data)), catalogs };
}

// Every item id and category id mentioned in a class's starting equipment.
function equipmentReferences(choices, startingEquipment) {
    const items = startingEquipment.map(entry => entry.item);
    const categories = [];
    const visitOption = option => {
        if (option.item) items.push(option.item);
        else if (option.bundle) option.bundle.forEach(visitOption);
        else visitChoice(option.choice);
    };
    const visitChoice = choice => {
        if (choice.category) categories.push(choice.category);
        else choice.from.forEach(visitOption);
    };
    choices.forEach(visitChoice);
    return { items, categories };
}

describe('2014 class structure', () => {
    it('has an entry for every class, matching the localized data', async () => {
        const { structure, catalogs } = await setup();
        for (const locale of LOCALES) {
            expect(Object.keys(structure.classes).sort(), locale).toEqual(Object.keys(catalogs[locale].classes).sort());
            for (const [id, data] of Object.entries(catalogs[locale].classes)) {
                const entry = structure.classes[id];
                expect(`d${entry.hitDie}`, `${locale}/${id} hit die`).toBe(data.hitDie);
                expect(entry.hitDie, `${locale}/${id} hit points at level 1`).toBe(data.hpAtLevel1);
                expect(entry.skillChoices.choose, `${locale}/${id} skill count`).toBe(data.skillsCount);
                expect(entry.savingThrows.length, `${locale}/${id} saving throws`).toBe(data.savingThrows.length);
            }
        }
    });

    it('uses known ability and skill ids', async () => {
        const { structure } = await setup();
        for (const [id, entry] of Object.entries(structure.classes)) {
            for (const ability of entry.savingThrows) expect(ABILITIES, id).toContain(ability);
            for (const skill of entry.skillChoices.from) expect(SKILLS, id).toContain(skill);
            expect(entry.skillChoices.from.length, id).toBeGreaterThanOrEqual(entry.skillChoices.choose);
        }
    });

    it('refers only to items and categories of the equipment catalog', async () => {
        const { structure, itemIds, categoryIds } = await setup();
        for (const [id, entry] of Object.entries(structure.classes)) {
            const { items, categories } = equipmentReferences(entry.startingEquipmentChoices, entry.startingEquipment);
            for (const item of items) expect(itemIds.has(item), `${id}: item ${item}`).toBe(true);
            for (const category of categories) expect(categoryIds.has(category), `${id}: category ${category}`).toBe(true);
        }
    });
});

describe('2014 background structure', () => {
    it('matches the localized backgrounds in both Locales', async () => {
        const { structure, catalogs } = await setup();
        for (const locale of LOCALES) {
            const backgrounds = catalogs[locale].backgrounds;
            expect(Object.keys(structure.backgrounds).sort(), locale).toEqual(Object.keys(backgrounds).sort());
            for (const [id, data] of Object.entries(backgrounds)) {
                const entry = structure.backgrounds[id];
                const where = `${locale}/${id}`;
                expect(entry.skills.length, `${where} skills`).toBe(data.skillProficiencies.length);
                expect(entry.tools.length, `${where} tools`).toBe(data.toolProficiencies.length);
                expect(entry.languages, `${where} languages`).toBe(data.languages);
                // The localized list ends with the belt pouch, which is the gold; the rest lines up item by item.
                expect(entry.equipment.length, `${where} equipment lines`).toBe(data.equipment.length - 1);
                expect(data.equipment.at(-1), `${where} pouch`).toContain(String(entry.gold));
            }
        }
    });

    it('refers only to known skills, tools and catalog items', async () => {
        const { structure, itemIds } = await setup();
        for (const [id, entry] of Object.entries(structure.backgrounds)) {
            for (const skill of entry.skills) expect(SKILLS, id).toContain(skill);
            for (const tool of entry.tools) {
                if (tool.anyOf) expect(Object.keys(structure.toolGroups), id).toContain(tool.anyOf);
                else expect(itemIds.has(tool.id) || PROFICIENCY_GROUPS.includes(tool.id), `${id}: tool ${tool.id}`).toBe(true);
            }
            for (const line of entry.equipment.filter(Boolean)) {
                for (const item of line.choice || [line.item]) expect(itemIds.has(item), `${id}: item ${item}`).toBe(true);
            }
        }
        for (const [group, ids] of Object.entries(structure.toolGroups)) {
            for (const item of ids) expect(itemIds.has(item), `group ${group}: ${item}`).toBe(true);
        }
    });
});

describe('2014 race structure', () => {
    it('matches the localized species and subraces in both Locales', async () => {
        const { structure, catalogs } = await setup();
        for (const locale of LOCALES) {
            const races = catalogs[locale].races;
            expect(Object.keys(structure.races).sort(), locale).toEqual(Object.keys(races).sort());
            for (const [id, data] of Object.entries(races)) {
                const entry = structure.races[id];
                const where = `${locale}/${id}`;
                expect(entry.speed, `${where} speed`).toBe(data.speed);
                expect(entry.size, `${where} size`).toBe(data.size.toLowerCase() === 'small' || data.size === 'Маленький' ? 'small' : 'medium');
                expect(entry.languages.length + (entry.languageChoices || 0), `${where} languages`).toBe(data.languages.length);
                expect(Object.keys(entry.subraces || {}).sort(), `${where} subraces`).toEqual(Object.keys(data.subraces || {}).sort());
            }
        }
    });

    it('refers only to known skills, catalog items and spells', async () => {
        const { structure, itemIds, spellIds } = await setup();
        const check = (where, entry) => {
            for (const skill of entry.skills || []) expect(SKILLS, where).toContain(skill);
            for (const item of [...(entry.weapons || []), ...(entry.armor || [])]) {
                expect(itemIds.has(item) || PROFICIENCY_GROUPS.includes(item), `${where}: ${item}`).toBe(true);
            }
            for (const tool of entry.tools || []) {
                if (tool.anyOf) expect(Object.keys(structure.toolGroups), where).toContain(tool.anyOf);
                else expect(itemIds.has(tool.id), `${where}: ${tool.id}`).toBe(true);
            }
            for (const { spell, level } of entry.spells || []) {
                expect(spellIds.has(spell), `${where}: ${spell}`).toBe(true);
                expect(level, where).toBeGreaterThanOrEqual(1);
            }
        };
        for (const [id, race] of Object.entries(structure.races)) {
            check(id, race);
            for (const [subraceId, subrace] of Object.entries(race.subraces || {})) check(`${id}/${subraceId}`, subrace);
        }
    });
});

describe('loadStructure', () => {
    it('loads once per edition', async () => {
        expect(await loadStructure('2014')).toBe(await loadStructure('2014'));
    });

    it('rejects an edition without structure', async () => {
        await expect(loadStructure('2024')).rejects.toThrow('No structure');
    });
});
