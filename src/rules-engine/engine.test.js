import { describe, expect, it } from 'vitest';
import { loadRuleSet } from '../data/catalog/ruleset.js';
import { loadEquipment } from '../data/catalog/reference.js';
import { computeArmorClass, foldMoney, resolveCreation } from './engine.js';

const scores = { str: 10, dex: 12, con: 14, int: 10, wis: 15, cha: 10 };
async function create(edition, locale, selection) {
    const ruleSet = await loadRuleSet(edition, locale);
    const { data: equipment } = await loadEquipment(edition, locale);
    return resolveCreation({ ruleSet, equipment, selection: { level: 1, abilityScores: scores, ...selection } });
}
const ids = result => result.items.map(item => item.itemId);
const count = (result, id) => result.items.filter(item => item.itemId === id).reduce((sum, item) => sum + item.count, 0);

describe('level-1 Acolyte Cleric, 2014', () => {
    const selection = { classId: 'cleric', speciesId: 'human', backgroundId: 'acolyte', classSkills: ['history', 'medicine'] };

    it('gets exactly the class and background gear, gold and skills', async () => {
        const result = await create('2014', 'en', selection);
        expect(result.skills.sort()).toEqual(['history', 'insight', 'medicine', 'religion']);
        expect(result.wallet).toEqual({ gold: 15, silver: 0, copper: 0 });
        expect(ids(result).sort()).toEqual([
            'amulet', 'amulet', 'clothes-common', 'crossbow-bolt', 'crossbow-light', 'mace', 'priests-pack', 'scale-mail', 'shield', 'vestments', null, null
        ].sort());
        expect(count(result, 'crossbow-bolt')).toBe(20);
        expect(result.items.filter(item => item.itemId === null).map(item => item.name)).toEqual(['A prayer book or prayer wheel', '5 sticks of incense']);
    });

    it('wears the scale mail and the shield: 14 + Dex (max 2) + 2', async () => {
        const result = await create('2014', 'en', selection);
        expect(result.armorClass).toBe(17);
        expect(result.items.filter(item => item.equipped && item.category === 'armor').map(item => item.itemId).sort()).toEqual(['scale-mail', 'shield']);
    });

    it('hit points are the hit die plus Constitution', async () => {
        expect((await create('2014', 'en', selection)).hitPoints).toBe(10);
    });

    it('a chosen option replaces the default one', async () => {
        const result = await create('2014', 'en', { ...selection, answers: { 'class.1': 1, 'class.2': 2 } });
        expect(ids(result)).toContain('warhammer');
        expect(ids(result)).not.toContain('mace');
        expect(ids(result)).toContain('chain-mail');
        expect(result.armorClass).toBe(18); // chain mail 16 + shield 2, no Dexterity
    });

    it('the receipt names where each thing came from', async () => {
        const { receipt } = await create('2014', 'en', selection);
        const background = receipt.find(entry => entry.source.kind === 'background');
        expect(background.name).toBe('Acolyte');
        expect(background.gives).toContainEqual({ type: 'money', unit: 'gp', amount: 15 });
        expect(background.gives).toContainEqual({ type: 'skill', id: 'insight' });
        expect(background.gives.filter(entry => entry.type === 'item').map(entry => entry.itemId)).toContain('amulet');
    });

    it('works the same in Russian', async () => {
        const ru = await create('2014', 'ru', selection);
        const en = await create('2014', 'en', selection);
        expect(ids(ru)).toEqual(ids(en));
        expect(ru.armorClass).toBe(en.armorClass);
        expect(ru.items.find(item => item.itemId === 'mace').name).toBe('Булава');
    });
});

describe('level-1 Acolyte Cleric, 2024', () => {
    const selection = { classId: 'cleric', speciesId: 'human', backgroundId: 'acolyte', classSkills: ['history', 'medicine'] };

    it('package A of the class and the background: both gold amounts reach the purse', async () => {
        const result = await create('2024', 'en', selection);
        expect(result.wallet.gold).toBe(7 + 8);
        expect(ids(result)).toEqual(expect.arrayContaining(['chain-shirt', 'shield', 'mace', 'priests-pack', 'calligraphers-supplies', 'book', 'robe']));
        expect(count(result, 'parchment')).toBe(10);
        expect(result.items.filter(item => item.itemId === 'amulet').length).toBe(2); // one holy symbol from each source
        expect(result.skills.sort()).toEqual(['history', 'insight', 'medicine', 'religion']);
        expect(result.armorClass).toBe(16); // chain shirt 13 + Dex 1 + shield 2
    });

    it('taking the gold option gives gold and no gear from that source', async () => {
        const result = await create('2024', 'en', { ...selection, answers: { 'class.0': 1 } });
        expect(result.wallet.gold).toBe(110 + 8);
        expect(ids(result)).not.toContain('mace');
        expect(ids(result)).toContain('robe');
        expect(result.armorClass).toBe(11); // no armor: 10 + Dex 1
    });

    it('lists the decisions the player can still make', async () => {
        const { decisions } = await create('2024', 'en', selection);
        expect(decisions.map(decision => decision.id)).toEqual(['class.0', 'class.0.0.3.0', 'background.0', 'background.0.0.2.0']);
        expect(decisions.find(decision => decision.kind === 'pick').category).toBe('holy-symbols');
    });

    it('no equipment: nothing in the inventory, no gold, unarmored AC', async () => {
        const result = await create('2024', 'en', { ...selection, equipment: 'none' });
        expect(result.items).toEqual([]);
        expect(result.wallet.gold).toBe(0);
        expect(result.armorClass).toBe(11);
    });
});

describe('every class and background resolves with default answers', () => {
    for (const edition of ['2014', '2024']) {
        it(edition, async () => {
            const ruleSet = await loadRuleSet(edition, 'en');
            for (const cls of ruleSet.classes) for (const background of ruleSet.backgrounds) {
                const result = await create(edition, 'en', { classId: cls.id, speciesId: ruleSet.species[0].id, backgroundId: background.id, classSkills: [] });
                expect(result.items.length, `${cls.id}/${background.id}`).toBeGreaterThan(0);
                expect(result.items.every(item => item.name), `${cls.id}/${background.id}`).toBe(true);
                expect(Number.isFinite(result.armorClass)).toBe(true);
            }
        });
    }
});

describe('armor class', () => {
    const armor = (index, armorClass, categories = ['armor']) => ({ item: { index, category: 'armor', categories, armorClass } });
    it('barbarian and monk unarmored defense', () => {
        const s = { ...scores, dex: 14, con: 16, wis: 14 };
        expect(computeArmorClass([], s, 'barbarian').value).toBe(10 + 2 + 3);
        expect(computeArmorClass([], s, 'monk').value).toBe(10 + 2 + 2);
        expect(computeArmorClass([armor('shield', { base: 2, dexBonus: false, maxBonus: null }, ['armor', 'shields'])], s, 'monk').value).toBe(14);
    });
    it('heavy armor ignores Dexterity, medium caps it', () => {
        const s = { ...scores, dex: 18 };
        expect(computeArmorClass([armor('chain-mail', { base: 16, dexBonus: false, maxBonus: null })], s).value).toBe(16);
        expect(computeArmorClass([armor('scale-mail', { base: 14, dexBonus: true, maxBonus: 2 })], s).value).toBe(16);
        expect(computeArmorClass([armor('leather-armor', { base: 11, dexBonus: true, maxBonus: null })], s).value).toBe(15);
    });
});

describe('money', () => {
    it('folds platinum and electrum into gold and silver', () => {
        expect(foldMoney({ pp: 1, gp: 5, ep: 2, sp: 1, cp: 3 })).toEqual({ gold: 15, silver: 11, copper: 3 });
    });
});

describe('level-1 hit points', () => {
    const classes = { barbarian: 12, fighter: 10, paladin: 10, ranger: 10, bard: 8, cleric: 8, druid: 8, monk: 8, rogue: 8, warlock: 8, sorcerer: 6, wizard: 6 };
    const base = { speciesId: 'human', classSkills: [] };

    for (const edition of ['2014', '2024']) {
        it(`every class starts with its die plus Constitution, ${edition}`, async () => {
            const ruleSet = await loadRuleSet(edition, 'en');
            const background = ruleSet.backgrounds.find(entry => entry.feat?.id !== 'tough').id;
            for (const [classId, die] of Object.entries(classes)) {
                const result = await create(edition, 'en', { ...base, edition, classId, backgroundId: background, equipment: 'none' });
                expect(result.hitPoints, classId).toBe(die + 2); // Con 14
            }
        });
    }

    // No SRD 2024 background grants Tough, but a custom one can: the rule still has to hold.
    it('the Tough origin feat adds 2 at level 1 (2024)', async () => {
        const ruleSet = await loadRuleSet('2024', 'en');
        const sample = ruleSet.backgrounds[0];
        const withTough = { ...ruleSet, backgrounds: [{ ...sample, feat: { id: 'tough', name: 'Tough' } }] };
        const { data: equipment } = await loadEquipment('2024', 'en');
        const result = resolveCreation({ ruleSet: withTough, equipment, selection: { level: 1, edition: '2024', abilityScores: scores, ...base, classId: 'fighter', backgroundId: sample.id, equipment: 'none' } });
        expect(result.hitPoints).toBe(10 + 2 + 2);
    });

    it('a Hill Dwarf adds 1 (2014), a Mountain Dwarf does not', async () => {
        const hill = await create('2014', 'en', { ...base, edition: '2014', classId: 'fighter', speciesId: 'dwarf', subspeciesId: 'hill-dwarf', backgroundId: 'acolyte', equipment: 'none' });
        const mountain = await create('2014', 'en', { ...base, edition: '2014', classId: 'fighter', speciesId: 'dwarf', subspeciesId: 'mountain-dwarf', backgroundId: 'acolyte', equipment: 'none' });
        expect(hill.hitPoints).toBe(10 + 2 + 1);
        expect(mountain.hitPoints).toBe(10 + 2);
    });

    it('a 2024 Dwarf adds 1 (Dwarven Toughness)', async () => {
        const ruleSet = await loadRuleSet('2024', 'en');
        const background = ruleSet.backgrounds.find(entry => entry.feat?.id !== 'tough').id;
        const result = await create('2024', 'en', { ...base, edition: '2024', classId: 'fighter', speciesId: 'dwarf', backgroundId: background, equipment: 'none' });
        expect(result.hitPoints).toBe(10 + 2 + 1);
    });
});
