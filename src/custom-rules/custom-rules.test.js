import { describe, expect, it } from 'vitest';
import { loadRuleSet } from '../data/catalog/ruleset.js';
import { loadEquipment } from '../data/catalog/reference.js';
import { resolveCreation } from '../rules-engine/engine.js';
import { eligibleFeats } from '../level-up/choices.js';
import { addEntry, applyToLegacyCatalogs, customSkillOptions, emptyCustomRules, isCustomId, mergeRuleSet, normalizeClass, normalizeSpecies, parseTraits, removeEntry } from './custom-rules.js';

const classInput = { name: 'Артифисер', hitDie: '8', savingThrows: ['con', 'int'], skillChoose: '2', skillFrom: ['arcana', 'investigation', 'sleight-of-hand'], spellcastingAbility: 'int', proficiencies: 'Лёгкие доспехи\nИнструменты', subclasses: 'Алхимик\nАрмореr' };
const speciesInput = { name: 'Лисолюд', size: 'small', speed: '35', darkvision: '60', abilityBonus: { dex: '2', cha: '1', str: '' }, languages: 'Общий, Лисий', traits: 'Хитрость: преимущество на Обман\nЧутьё' };
const featInput = { name: 'Мастер ножей', category: 'general', minimumLevel: '4', description: 'Бросать ножи.' };

describe('normalizing', () => {
    it('needs a name', () => {
        expect(() => normalizeClass({ name: '  ' })).toThrow();
        expect(() => normalizeSpecies({})).toThrow();
    });
    it('keeps only known values', () => {
        const cls = normalizeClass({ ...classInput, hitDie: '7', savingThrows: ['con', 'luck', 'int', 'wis'], skillChoose: '9', skillFrom: ['arcana', 'flying'] });
        expect(cls.hitDie).toBe(8);
        expect(cls.savingThrows).toEqual(['con', 'int']);
        expect(cls.skillChoices).toEqual({ choose: 1, from: ['arcana'] });
    });
    it('reads species traits, bonuses and darkvision', () => {
        const sp = normalizeSpecies(speciesInput);
        expect(sp.abilityBonus).toEqual({ dex: 2, cha: 1 });
        expect(sp.traits).toEqual([{ name: 'Хитрость', description: 'преимущество на Обман' }, { name: 'Чутьё', description: '' }]);
        expect(sp.darkvision).toBe(60);
        expect(parseTraits('')).toEqual([]);
    });
});

describe('adding and removing', () => {
    it('gives each entry a custom id, unique even for equal names, and does not change the input', () => {
        const start = emptyCustomRules();
        const once = addEntry(start, 'feats', featInput);
        const twice = addEntry(once, 'feats', featInput);
        expect(start.feats).toEqual([]);
        expect(twice.feats.map(f => f.id)).toEqual([once.feats[0].id, `${once.feats[0].id}-2`]);
        expect(twice.feats.every(f => isCustomId(f.id))).toBe(true);
        expect(removeEntry(twice, 'feats', once.feats[0].id).feats).toHaveLength(1);
    });
});

describe('merged into the rule data', () => {
    const custom = addEntry(addEntry(addEntry(emptyCustomRules(), 'classes', classInput), 'species', speciesInput), 'feats', featInput);

    it.each(['2014', '2024'])('%s: custom entries join the SRD ones and keep the shape', async edition => {
        const base = await loadRuleSet(edition, 'en');
        const merged = mergeRuleSet(base, custom);
        expect(merged.classes).toHaveLength(base.classes.length + 1);
        expect(merged.species).toHaveLength(base.species.length + 1);
        expect(base.classes.some(c => c.custom)).toBe(false);
        const cls = merged.classes.find(c => c.custom);
        expect(cls).toMatchObject({ hitDie: 8, savingThrows: ['con', 'int'], startingEquipment: [] });
        expect(cls.subclasses).toHaveLength(2);
    });

    it('custom feats are offered by category and level, beside the one 2014 SRD feat', async () => {
        const merged = mergeRuleSet(await loadRuleSet('2014', 'en'), custom);
        expect(eligibleFeats(merged, { category: 'general', level: 4, taken: [] }).map(f => f.name)).toEqual(['Grappler', 'Мастер ножей']);
        expect(eligibleFeats(merged, { category: 'general', level: 3, taken: [] }).map(f => f.name)).toEqual(['Grappler']);
    });

    it('the creation engine can build a Character from a custom class and species', async () => {
        const merged = mergeRuleSet(await loadRuleSet('2024', 'en'), custom);
        const equipment = (await loadEquipment('2024', 'en')).data;
        const cls = merged.classes.find(c => c.custom); const sp = merged.species.find(s => s.custom);
        const result = resolveCreation({ ruleSet: merged, equipment, selection: { level: 1, classId: cls.id, speciesId: sp.id, backgroundId: merged.backgrounds[0].id, abilityScores: { str: 10, dex: 14, con: 12, int: 15, wis: 10, cha: 8 }, classSkills: ['arcana', 'investigation'], equipment: 'none', answers: {} } });
        expect(result.hitPoints).toBe(8 + 1);
        expect(result.receipt.some(entry => entry.id === cls.id)).toBe(true);
    });
});

describe('legacy catalogs', () => {
    it('adds, then replaces and removes, custom entries without touching the others', () => {
        const target = { classData: { rogue: { name: 'Плут' } }, classRules: { rogue: { name: 'Плут' } }, races: { elf: { name: 'Эльф' } } };
        const custom = addEntry(addEntry(emptyCustomRules(), 'classes', classInput), 'species', speciesInput);
        applyToLegacyCatalogs(target, custom);
        const classId = custom.classes[0].id;
        expect(target.classData[classId]).toMatchObject({ name: 'Артифисер', hitDie: 'd8', savingThrows: ['Телосложение', 'Интеллект'], primaryStat: 'Интеллект', skillsCount: 2 });
        expect(target.classRules[classId]).toBe(target.classData[classId]);
        expect(target.races[custom.species[0].id]).toMatchObject({ speed: 35, size: 'Маленький', abilityBonus: { dex: 2, cha: 1 } });
        expect(customSkillOptions(custom, classId)).toEqual(['Arcana', 'Investigation', 'Sleight of Hand']);
        applyToLegacyCatalogs(target, emptyCustomRules());
        expect(Object.keys(target.classData)).toEqual(['rogue']);
        expect(Object.keys(target.races)).toEqual(['elf']);
    });
});

describe('the legacy catalogs holding custom entries do not break the 2014 rule set', () => {
    it('buildRuleSet2014 ignores entries marked custom', async () => {
        const { buildRuleSet2014 } = await import('../data/catalog/ruleset.js');
        const { loadCatalog } = await import('../data/catalog/catalog.js');
        const { loadStructure } = await import('../data/catalog/structure.js');
        const [catalog, structure] = await Promise.all([loadCatalog('2014', 'en'), loadStructure('2014')]);
        const custom = addEntry(addEntry(emptyCustomRules(), 'classes', classInput), 'species', speciesInput);
        const polluted = { ...catalog, classes: { ...catalog.classes }, races: { ...catalog.races } };
        applyToLegacyCatalogs({ classData: polluted.classes, classRules: {}, races: polluted.races }, custom);
        const ruleSet = buildRuleSet2014(polluted, structure);
        expect(ruleSet.classes).toHaveLength(Object.keys(catalog.classes).length);
        expect(ruleSet.species).toHaveLength(Object.keys(catalog.races).length);
    });
});
