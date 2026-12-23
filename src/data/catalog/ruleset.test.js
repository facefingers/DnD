import { describe, expect, it } from 'vitest';
import { loadEquipment } from './reference.js';
import { loadRuleSet } from './ruleset.js';

const EDITIONS = ['2014', '2024'];
const LOCALES = ['ru', 'en'];
const ABILITIES = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
const SKILLS = [
    'acrobatics', 'animal-handling', 'arcana', 'athletics', 'deception', 'history', 'insight', 'intimidation', 'investigation',
    'medicine', 'nature', 'perception', 'performance', 'persuasion', 'religion', 'sleight-of-hand', 'stealth', 'survival'
];

const keysOf = list => Object.keys(list[0]).sort();

// Every Choice and Option below a starting-equipment list: { items, categories, money, texts }.
function collect(choices) {
    const found = { items: [], categories: [], money: [], texts: [] };
    const option = value => {
        if (value.item) { found.items.push(value.item); expect(value.count, value.item).toBeGreaterThan(0); }
        else if (value.category) found.categories.push(value.category);
        else if (value.money) found.money.push(value.money);
        else if (value.bundle) value.bundle.forEach(option);
        else if (value.choice) choice(value.choice);
        else if (typeof value.text === 'string') found.texts.push(value.text);
        else throw new Error(`Unknown option: ${JSON.stringify(value)}`);
    };
    const choice = value => {
        expect(value.choose, 'choose').toBeGreaterThanOrEqual(1);
        if (value.category) found.categories.push(value.category);
        else { expect(value.from.length).toBeGreaterThan(0); value.from.forEach(option); }
    };
    choices.forEach(choice);
    return found;
}

// A structure comparable across Locales: all text removed, only ids and numbers left.
function withoutText(value) {
    if (Array.isArray(value)) return value.map(withoutText);
    if (value && typeof value === 'object') {
        return Object.fromEntries(Object.entries(value)
            .filter(([key]) => !['name', 'description', 'text', 'note'].includes(key))
            .map(([key, entry]) => [key, withoutText(entry)]));
    }
    return value;
}

async function load(edition, locale) {
    return loadRuleSet(edition, locale);
}

describe('rule set', () => {
    for (const edition of EDITIONS) {
        describe(edition, () => {
            it('has the same ids and numbers in Russian and English', async () => {
                const [ru, en] = await Promise.all(LOCALES.map(locale => load(edition, locale)));
                expect(ru.edition).toBe(edition);
                for (const kind of ['classes', 'species', 'backgrounds', 'feats']) {
                    expect(ru[kind].length, kind).toBeGreaterThan(0);
                    const byId = list => kind === 'feats' ? [...list].sort((a, b) => a.id.localeCompare(b.id)) : list;
                    expect(withoutText(byId(ru[kind])), kind).toEqual(withoutText(byId(en[kind])));
                }
            });

            it('has a name (and no empty text) for everything', async () => {
                for (const locale of LOCALES) {
                    const set = await load(edition, locale);
                    for (const kind of ['classes', 'species', 'backgrounds', 'feats']) {
                        for (const entry of set[kind]) expect(entry.name, `${locale}/${kind}/${entry.id}`).toMatch(/\S/);
                    }
                    for (const species of set.species) {
                        for (const trait of species.traits) expect(trait.description, `${locale}/${species.id}/${trait.name}`).toMatch(/\S/);
                    }
                }
            });

            it('has valid class numbers, abilities and skills', async () => {
                const { classes } = await load(edition, 'en');
                expect(classes.map(cls => cls.id).sort()).toEqual(['barbarian', 'bard', 'cleric', 'druid', 'fighter', 'monk', 'paladin', 'ranger', 'rogue', 'sorcerer', 'warlock', 'wizard']);
                for (const cls of classes) {
                    expect([6, 8, 10, 12], cls.id).toContain(cls.hitDie);
                    expect(cls.savingThrows.length, cls.id).toBe(2);
                    for (const ability of cls.savingThrows) expect(ABILITIES, cls.id).toContain(ability);
                    for (const skill of cls.skillChoices.from) expect(SKILLS, cls.id).toContain(skill);
                    expect(cls.skillChoices.from.length, cls.id).toBeGreaterThanOrEqual(cls.skillChoices.choose);
                    expect(cls.proficiencies.every(id => !id.startsWith('saving-throw-')), cls.id).toBe(true);
                    expect(cls.startingEquipment.length, cls.id).toBeGreaterThan(0);
                }
            });

            it('has valid species and background fields', async () => {
                const { species, backgrounds } = await load(edition, 'en');
                for (const entry of species) {
                    expect(entry.speed, entry.id).toBeGreaterThanOrEqual(25);
                    expect(['small', 'medium', null], entry.id).toContain(entry.size);
                    expect(entry.darkvision === null || entry.darkvision >= 60, entry.id).toBe(true);
                    expect(entry.traits.length, entry.id).toBeGreaterThan(0);
                }
                for (const background of backgrounds) {
                    expect(background.skills.length, background.id).toBe(2);
                    for (const skill of background.skills) expect(SKILLS, background.id).toContain(skill);
                    expect(background.startingEquipment.length, background.id).toBeGreaterThan(0);
                }
            });

            it('refers only to items and categories of the equipment catalog', async () => {
                const { data: equipment } = await loadEquipment(edition, 'en');
                const itemIds = new Set(equipment.map(item => item.index));
                const categoryIds = new Set(equipment.flatMap(item => item.categories));
                const set = await load(edition, 'en');
                for (const entry of [...set.classes, ...set.backgrounds]) {
                    const { items, categories } = collect(entry.startingEquipment);
                    for (const item of items) expect(itemIds.has(item), `${entry.id}: item ${item}`).toBe(true);
                    for (const category of categories) expect(categoryIds.has(category), `${entry.id}: category ${category}`).toBe(true);
                }
            });
        });
    }

    it('gives 2014 and 2024 the same fields for every kind of entry', async () => {
        const [old, current] = await Promise.all(EDITIONS.map(edition => load(edition, 'en')));
        for (const kind of ['classes', 'species', 'backgrounds']) expect(keysOf(old[kind]), kind).toEqual(keysOf(current[kind]));
        expect(Object.keys(old.species[0].subspecies[0] || current.species[0].subspecies[0]).sort()).toEqual(['abilityBonus', 'id', 'name', 'traits']);
        expect(old.feats).toHaveLength(42);
        expect(new Set(old.feats.map(feat => feat.id)).size).toBe(42);
        expect(keysOf(old.feats)).toEqual(keysOf(current.feats));
        expect(keysOf(current.feats)).toEqual(['category', 'description', 'id', 'minimumLevel', 'name', 'repeatable']);
    });

    it('turns a background into gold and items the sheet can use (2014 Acolyte: 15 gp)', async () => {
        const { backgrounds } = await load('2014', 'en');
        const acolyte = backgrounds.find(background => background.id === 'acolyte');
        const { items, money, texts } = collect(acolyte.startingEquipment);
        expect(money).toEqual([{ amount: 15, unit: 'gp' }]);
        expect(items).toEqual(expect.arrayContaining(['vestments', 'clothes-common', 'amulet', 'emblem', 'reliquary']));
        expect(texts).toEqual(['A prayer book or prayer wheel', '5 sticks of incense']);
        // The Russian text entries are the Russian lines of the background.
        const ru = (await load('2014', 'ru')).backgrounds.find(background => background.id === 'acolyte');
        expect(collect(ru.startingEquipment).texts.every(text => /[А-Яа-я]/.test(text))).toBe(true);
    });

    it('offers 2024 backgrounds as gear plus gold or plain gold (Acolyte: 8 gp or 50 gp)', async () => {
        const { backgrounds } = await load('2024', 'en');
        const acolyte = backgrounds.find(background => background.id === 'acolyte');
        expect(acolyte.startingEquipment).toHaveLength(1);
        const [choice] = acolyte.startingEquipment;
        expect(choice.from).toHaveLength(2);
        expect(collect([{ choose: 1, from: [choice.from[0]] }]).money).toEqual([{ amount: 8, unit: 'gp' }]);
        expect(choice.from[1]).toEqual({ money: { amount: 50, unit: 'gp' } });
        expect(acolyte.feat).toMatchObject({ id: 'magic-initiate' });
        expect(acolyte.abilityScores).toEqual(['int', 'wis', 'cha']);
    });

    it('keeps a class starting package and its choices (2014 Fighter)', async () => {
        const { classes } = await load('2014', 'en');
        const fighter = classes.find(cls => cls.id === 'fighter');
        expect(fighter.hitDie).toBe(10);
        expect(fighter.savingThrows).toEqual(['str', 'con']);
        // The Fighter has no fixed items, so every entry is a real choice.
        expect(fighter.startingEquipment).toHaveLength(4);
        expect(collect(fighter.startingEquipment).items).toEqual(expect.arrayContaining(['chain-mail', 'longbow', 'dungeoneers-pack']));
    });

    it('loads once per edition and Locale', async () => {
        expect(await load('2024', 'ru')).toBe(await load('2024', 'ru'));
    });
});
