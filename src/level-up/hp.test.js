import { describe, expect, it } from 'vitest';
import { loadRuleSet } from '../data/catalog/ruleset.js';
import { classData } from '../data/catalog/2014/ru/class-data.js';
import { averageRoll, extraHpPerLevel, featHpPerLevel, hasTough, levelUpHp, parseHitDie, retroactiveConHp, rollHitDie } from './hp.js';

const DICE = { barbarian: 12, fighter: 10, paladin: 10, ranger: 10, bard: 8, cleric: 8, druid: 8, monk: 8, rogue: 8, warlock: 8, sorcerer: 6, wizard: 6 };

describe('hit die per class', () => {
    for (const edition of ['2014', '2024']) {
        it(`both editions' class data agree with the rules, ${edition}`, async () => {
            const { classes } = await loadRuleSet(edition, 'en');
            expect(Object.fromEntries(classes.map(cls => [cls.id, cls.hitDie]))).toEqual(DICE);
        });
    }
    it('the sheet class data gives the same dice', () => {
        expect(Object.fromEntries(Object.entries(classData).map(([id, cls]) => [id, parseHitDie(cls.hitDie)]))).toEqual(DICE);
    });
    it('parses dice and rejects junk', () => {
        expect(parseHitDie('d10')).toBe(10);
        expect(parseHitDie(8)).toBe(8);
        expect(parseHitDie('')).toBeNull();
        expect(parseHitDie(undefined)).toBeNull();
    });
});

describe('average and rolled hit points', () => {
    for (const [cls, die] of Object.entries(DICE)) {
        it(`${cls} (d${die}): average ${die / 2 + 1}, rolled uses the roll, +1 Constitution modifier`, () => {
            expect(averageRoll(die)).toBe(die / 2 + 1);
            expect(levelUpHp({ die, method: 'average', con: 12 }).gain).toBe(die / 2 + 1 + 1);
            expect(levelUpHp({ die, method: 'rolled', roll: die, con: 12 }).gain).toBe(die + 1);
            expect(levelUpHp({ die, method: 'rolled', roll: 3, con: 10 }).gain).toBe(3);
        });
    }
    it('rejects a roll outside the die and an unknown method', () => {
        expect(() => levelUpHp({ die: 8, method: 'rolled', roll: 9, con: 10 })).toThrow();
        expect(() => levelUpHp({ die: 8, method: 'rolled', roll: 0, con: 10 })).toThrow();
        expect(() => levelUpHp({ die: 8, method: 'rolled', con: 10 })).toThrow();
        expect(() => levelUpHp({ die: 8, method: 'guess', con: 10 })).toThrow();
        expect(() => levelUpHp({ die: 1, method: 'average', con: 10 })).toThrow();
    });
    it('a roll helper stays within the die', () => {
        expect(rollHitDie(8, () => 0)).toBe(1);
        expect(rollHitDie(8, () => 0.999999)).toBe(8);
    });
});

describe('Constitution and Tough', () => {
    it('a negative modifier lowers the gain but never below 1', () => {
        expect(levelUpHp({ die: 6, method: 'average', con: 8 }).gain).toBe(3);
        const low = levelUpHp({ die: 6, method: 'rolled', roll: 1, con: 3 });
        expect(low.gain).toBe(1);
        expect(low.breakdown.raised).toBe(true);
    });
    it('Tough adds 2 per level', () => {
        expect(levelUpHp({ die: 8, method: 'average', con: 14, tough: true }).gain).toBe(5 + 2 + 2);
        expect(levelUpHp({ die: 8, method: 'average', con: 14, tough: false }).gain).toBe(7);
    });
    it('finds Tough as the origin feat or a taken feat', () => {
        expect(hasTough({ originFeat: 'tough' })).toBe(true);
        expect(hasTough({ feats: ['alert', 'tough'] })).toBe(true);
        expect(hasTough({ feats: [{ id: 'tough' }] })).toBe(true);
        expect(hasTough({ originFeat: 'alert' })).toBe(false);
        expect(hasTough({})).toBe(false);
    });
    it('a Constitution change moves every earlier level', () => {
        expect(retroactiveConHp(14, 16, 5)).toBe(5);
        expect(retroactiveConHp(15, 13, 3)).toBe(-3);
        expect(retroactiveConHp(12, 8, 4)).toBe(-8);
    });
});

describe('fixed per-level hit points from species and subclass', async () => {
    const { extraHpPerLevel, speciesHpPerLevel } = await import('./hp.js');

    it('Hill Dwarf (2014) and any Dwarf (2024) get 1; nobody else does', () => {
        expect(speciesHpPerLevel({ edition: '2014', race: 'dwarf', subrace: 'hill-dwarf' })).toBe(1);
        expect(speciesHpPerLevel({ edition: '2014', race: 'dwarf', subrace: 'mountain-dwarf' })).toBe(0);
        expect(speciesHpPerLevel({ edition: '2024', race: 'dwarf' })).toBe(1);
        expect(speciesHpPerLevel({ edition: '2014', race: 'elf', subrace: 'high-elf' })).toBe(0);
    });

    it('Draconic counts only for the Sorcerer levels', () => {
        const character = { class: 'sorcerer', subclass: 'draconic', race: 'human' };
        expect(extraHpPerLevel(character, 'sorcerer')).toBe(1);
        expect(extraHpPerLevel(character, 'fighter')).toBe(0);
        expect(extraHpPerLevel({ class: 'fighter', subclasses: { sorcerer: 'draconic-sorcery' } }, 'sorcerer')).toBe(1);
        expect(extraHpPerLevel({ class: 'sorcerer', subclass: 'wild-magic' }, 'sorcerer')).toBe(0);
    });

    it('the extra adds to a level-up and shows in the breakdown', () => {
        expect(levelUpHp({ die: 10, method: 'average', con: 14, extra: 1 })).toMatchObject({ gain: 9, breakdown: { extra: 1 } });
    });
});

describe('hit points per level from a typed feat', () => {
    it('adds the numbers the player entered and ignores anything else', () => {
        expect(featHpPerLevel({ feats: [{ id: null, name: 'Hardy', hpPerLevel: 2 }, { id: null, name: 'Lucky' }, { id: 'tough' }, { name: 'x', hpPerLevel: -3 }, { name: 'y', hpPerLevel: '4' }] })).toBe(2);
        expect(featHpPerLevel({})).toBe(0);
        expect(featHpPerLevel(null)).toBe(0);
    });

    it('counts toward the per-level extra, together with species and subclass', () => {
        const character = { edition: '2014', race: 'dwarf', subrace: 'hill-dwarf', class: 'fighter', feats: [{ name: 'Hardy', hpPerLevel: 2 }] };
        expect(extraHpPerLevel(character, 'fighter')).toBe(3);
        expect(levelUpHp({ die: 10, method: 'average', con: 12, extra: extraHpPerLevel(character, 'fighter') })).toMatchObject({ gain: 6 + 1 + 3 });
    });
});
// The totals of https://5ehpcalculator.com/ (average): the die and CON at level 1, then die / 2 + 1 and CON
// per level, plus 1 per level for a Hill Dwarf or a Draconic Sorcerer and 2 per level for Tough.
describe('average hit points match 5ehpcalculator.com', async () => {
    const { extraHpPerLevel } = await import('./hp.js');
    const total = (die, con, level, character, tough = false) => {
        const extra = extraHpPerLevel(character, character.class);
        let hp = die + Math.floor((con - 10) / 2) + extra + (tough ? 2 : 0);
        for (let next = 2; next <= level; next++) hp += levelUpHp({ die, method: 'average', con, tough, extra }).gain;
        return hp;
    };

    it('adds up level by level', () => {
        expect(total(8, 12, 3, { class: 'cleric' })).toBe(21);
        expect(total(12, 16, 5, { class: 'barbarian' }, true)).toBe(65);
        expect(total(8, 14, 4, { class: 'cleric', edition: '2014', race: 'dwarf', subrace: 'hill-dwarf' })).toBe(35);
        expect(total(6, 14, 5, { class: 'sorcerer', subclass: { id: 'draconic', name: 'Draconic Bloodline' } })).toBe(37);
    });
});
