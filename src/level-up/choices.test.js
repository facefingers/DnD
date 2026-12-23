import { describe, expect, it } from 'vitest';
import { loadRuleSet } from '../data/catalog/ruleset.js';
import { loadClassProgression } from '../data/catalog/reference.js';
import { SPELLS as SPELLS_2014 } from '../data/catalog/2014/en/spells.js';
import { SPELLS as SPELLS_2024 } from '../data/catalog/2024/en/spells.js';
import { abilitiesWithRoom, applyAbilityImprovement, applyFeatAbility, eligibleFeats, featProblem, featFitsRace, fromSources, featAbilityChoices, featBonuses, featHitPoints, spellChoiceState, spellRules, subclassOptions } from './choices.js';
import { CLASS_FEATURES } from '../data/catalog/2014/en/class-features.js';

const scores = { str: 10, dex: 14, con: 14, int: 12, wis: 19, cha: 8 };
const CASTERS = ['bard', 'cleric', 'druid', 'paladin', 'ranger', 'sorcerer', 'warlock', 'wizard'];

describe('ability score improvement', () => {
    it('+2 to one ability or +1 to two', () => {
        expect(applyAbilityImprovement(scores, { dex: 2 }).dex).toBe(16);
        expect(applyAbilityImprovement(scores, { str: 1, int: 1 })).toMatchObject({ str: 11, int: 13 });
    });
    it('rejects other splits, unknown abilities and going past 20', () => {
        expect(() => applyAbilityImprovement(scores, { str: 1 })).toThrow();
        expect(() => applyAbilityImprovement(scores, { str: 2, dex: 2 })).toThrow();
        expect(() => applyAbilityImprovement(scores, { str: 1, dex: 1, con: 1 })).toThrow();
        expect(() => applyAbilityImprovement(scores, { luck: 2 })).toThrow();
        expect(() => applyAbilityImprovement(scores, { wis: 2 })).toThrow();
        expect(applyAbilityImprovement(scores, { wis: 2 }, { allowOver: true }).wis).toBe(21);
    });
    it('lists abilities that still have room', () => {
        expect(abilitiesWithRoom(scores, 2)).not.toContain('wis');
        expect(abilitiesWithRoom(scores, 1)).toContain('wis');
    });
});

describe('feats', () => {
    it('2024: general feats at level 4, not the epic boons; a taken feat is not offered twice', async () => {
        const ruleSet = await loadRuleSet('2024', 'en');
        const ids = eligibleFeats(ruleSet, { category: 'general', level: 4 }).map(feat => feat.id);
        expect(ids).toEqual(expect.arrayContaining(['ability-score-improvement', 'grappler']));
        expect(ids.some(id => id.startsWith('boon'))).toBe(false);
        const again = eligibleFeats(ruleSet, { category: 'general', level: 4, taken: ['grappler', 'ability-score-improvement'] }).map(feat => feat.id);
        expect(again).toEqual(['ability-score-improvement']); // the only repeatable one
    });
    it('2024 epic boons only come at 19', async () => {
        const ruleSet = await loadRuleSet('2024', 'en');
        expect(eligibleFeats(ruleSet, { category: 'epic-boon', level: 19 }).length).toBeGreaterThan(3);
    });
    it('2014 offers the feats of its rulebook, a taken one only if repeatable', async () => {
        const ids = eligibleFeats(await loadRuleSet('2014', 'en'), { category: 'general', level: 4, taken: ['lucky', 'elemental-adept'] }).map(feat => feat.id);
        expect(ids).toContain('sharpshooter');
        expect(ids).toContain('elemental-adept');
        expect(ids).not.toContain('lucky');
    });
    it('Tough gives 2 hit points per level already taken', () => {
        expect(featHitPoints('tough', 6)).toBe(12);
        expect(featHitPoints('alert', 6)).toBe(0);
    });
});

describe('subclass options', () => {
    it('lists the SRD subclass of the class', () => {
        expect(subclassOptions(CLASS_FEATURES.barbarian).map(sub => sub.name)).toEqual(['Berserker']);
        expect(subclassOptions(undefined)).toEqual([]);
    });
});

describe('spell rules at each level', () => {
    const byEdition = { 2014: SPELLS_2014, 2024: SPELLS_2024 };
    for (const edition of ['2014', '2024']) {
        it(`only legal spells are offered for every caster and level, ${edition}`, async () => {
            const progression = await loadClassProgression(edition);
            for (const classId of CASTERS) for (let level = 1; level <= 20; level++) {
                const rules = spellRules({ edition, classId, level, abilityScores: scores, row: progression[classId][level - 1] });
                if (!rules) continue;
                const state = spellChoiceState({ rules, classSpells: byEdition[edition][classId], chosen: [] });
                expect(state.offered.length, `${classId} ${level}`).toBeGreaterThan(0);
                for (const spell of state.offered) expect(spell.level === 0 || spell.level <= rules.maxSpellLevel, `${classId} ${level} ${spell.name}`).toBe(true);
                if (rules.cantrips === 0) expect(state.offered.every(spell => spell.level > 0)).toBe(true);
            }
        });
    }

    it('2014 Wizard level 3: 4 cantrips-free list, level 2 spells, book of 10', async () => {
        const row = (await loadClassProgression('2014')).wizard[2];
        const rules = spellRules({ edition: '2014', classId: 'wizard', level: 3, abilityScores: scores, row });
        expect(rules).toMatchObject({ kind: 'spellbook', cantrips: 3, maxSpellLevel: 2, max: 10, preparedMax: 4 }); // Int 12 (+1) + level 3
    });

    it('2014 Sorcerer knows a fixed number; 2024 Sorcerer prepares', async () => {
        const old = spellRules({ edition: '2014', classId: 'sorcerer', level: 5, abilityScores: scores, row: (await loadClassProgression('2014')).sorcerer[4] });
        expect(old).toMatchObject({ kind: 'known', max: 6, cantrips: 5, maxSpellLevel: 3 });
        const now = spellRules({ edition: '2024', classId: 'sorcerer', level: 5, abilityScores: scores, row: (await loadClassProgression('2024')).sorcerer[4] });
        expect(now).toMatchObject({ kind: 'prepared', max: 9, cantrips: 5 });
    });

    it('2014 Cleric prepares Wisdom modifier + level; 2014 Paladin half its level, and starts at level 2', async () => {
        const progression = await loadClassProgression('2014');
        expect(spellRules({ edition: '2014', classId: 'cleric', level: 5, abilityScores: scores, row: progression.cleric[4] }).max).toBe(4 + 5); // Wis 19 = +4
        expect(spellRules({ edition: '2014', classId: 'paladin', level: 1, abilityScores: scores, row: progression.paladin[0] })).toBeNull();
        expect(spellRules({ edition: '2014', classId: 'paladin', level: 2, abilityScores: { ...scores, cha: 16 }, row: progression.paladin[1] }).max).toBe(3 + 1);
    });

    it('a Warlock offers spells no higher than its pact slots', async () => {
        const row = (await loadClassProgression('2014')).warlock[4]; // level 5: pact slots are 3rd level
        const rules = spellRules({ edition: '2014', classId: 'warlock', level: 5, abilityScores: scores, row });
        expect(rules.maxSpellLevel).toBe(3);
        const state = spellChoiceState({ rules, classSpells: SPELLS_2014.warlock, chosen: [] });
        expect(Math.max(...state.offered.map(spell => spell.level))).toBe(3);
    });

    it('counters and limits: full cantrips are no longer offered, chosen spells are hidden', async () => {
        const row = (await loadClassProgression('2014')).wizard[0];
        const rules = spellRules({ edition: '2014', classId: 'wizard', level: 1, abilityScores: scores, row });
        const chosen = [{ name: 'Light', level: 0 }, { name: 'Mage Hand', level: 0 }, { name: 'Fire Bolt', level: 0 }, { name: 'Sleep', level: 1 }];
        const state = spellChoiceState({ rules, classSpells: SPELLS_2014.wizard, chosen });
        expect(state.cantrips).toEqual({ have: 3, max: 3 });
        expect(state.spells).toEqual({ have: 1, max: 6 });
        expect(state.offered.some(spell => spell.level === 0)).toBe(false);
        expect(state.offered.some(spell => spell.name === 'Sleep')).toBe(false);
        expect(state.offered.every(spell => spell.level === 1)).toBe(true);
    });

    it('a non-caster has no spell rules', async () => {
        const row = (await loadClassProgression('2014')).fighter[4];
        expect(spellRules({ edition: '2014', classId: 'fighter', level: 5, abilityScores: scores, row })).toBeNull();
        expect(spellChoiceState({ rules: null, classSpells: [], chosen: [] })).toBeNull();
    });
});

describe('a typed feat that raises an ability', () => {
    const scores = { str: 10, dex: 16, con: 19, int: 12, wis: 13, cha: 20 };

    it('adds 1 to the chosen ability', () => {
        expect(applyFeatAbility(scores, 'dex')).toEqual({ ...scores, dex: 17 });
        expect(applyFeatAbility(scores, 'con').con).toBe(20);
    });

    it('stops at 20 and changes nothing when no ability is chosen', () => {
        expect(applyFeatAbility(scores, 'cha').cha).toBe(20);
        expect(applyFeatAbility(scores, '')).toBe(scores);
        expect(() => applyFeatAbility(scores, 'luck')).toThrow();
    });
});

describe('what a listed feat changes', () => {
    it('says why a feat does not suit the Character', () => {
        const rix = { race: 'tabaxi', class: 'rogue', str: 10, dex: 16, int: 12, wis: 13, cha: 15, feats: [] };
        expect(featProblem('fade-away', rix)).toBe('race');
        expect(featProblem('grappler', rix)).toBe('ability');
        expect(featProblem('skulker', rix)).toBeNull();
        expect(featProblem('ritual-caster', rix)).toBeNull();
        expect(featProblem('heavy-armor-master', rix)).toBe('armor');
        expect(featProblem('moderately-armored', rix)).toBeNull();
        expect(featProblem('war-caster', rix)).toBe('spells');
        expect(featProblem('war-caster', rix, { castsSpells: true })).toBeNull();
        expect(featProblem('war-caster', { ...rix, subclass: 'arcane-trickster' })).toBeNull();
        expect(featProblem('heavy-armor-master', { ...rix, class: 'homebrew' })).toBeNull();
    });

    it('knows which race a racial feat is for', () => {
        expect(featFitsRace('lucky', 'tabaxi')).toBe(true);
        expect(featFitsRace('fade-away', 'tabaxi')).toBe(false);
        expect(featFitsRace('fade-away', 'gnome', 'rock-gnome')).toBe(true);
        expect(featFitsRace('drow-high-magic', 'elf', 'drow')).toBe(true);
        expect(featFitsRace('drow-high-magic', 'elf', 'wood-elf')).toBe(false);
        expect(featFitsRace('elven-accuracy', 'elf', 'wood-elf')).toBe(true);
    });

    it('offers only the ticked books, and always the player\'s own feats', () => {
        const feats = [{ id: 'lucky' }, { id: 'fade-away' }, { id: 'custom-1' }];
        expect(fromSources(feats, ['phb']).map(feat => feat.id)).toEqual(['lucky', 'custom-1']);
        expect(fromSources(feats, ['xge']).map(feat => feat.id)).toEqual(['fade-away', 'custom-1']);
    });

    it('raises only the abilities the feat allows', () => {
        expect(featAbilityChoices('2014', 'athlete')).toEqual(['str', 'dex']);
        expect(featAbilityChoices('2014', 'grappler')).toEqual([]);
        expect(featAbilityChoices('2024', 'grappler')).toEqual(['str', 'dex']);
        expect(featAbilityChoices('2014', null)).toEqual([]);
    });

    it('adds initiative, speed, passive perception and a saving throw', () => {
        const feats = [{ id: 'alert' }, { id: 'mobile' }, { id: 'observant' }, { id: 'resilient', ability: 'con' }, { id: null, name: 'Own' }];
        expect(featBonuses(feats, '2014', 2)).toEqual({ initiative: 5, speed: 10, passivePerception: 5, saves: ['con'] });
        expect(featBonuses([{ id: 'alert' }], '2024', 3).initiative).toBe(3);
        expect(featBonuses(undefined, '2014', 2)).toEqual({ initiative: 0, speed: 0, passivePerception: 0, saves: [] });
    });
});
