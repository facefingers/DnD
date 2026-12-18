import { describe, expect, it } from 'vitest';
import { loadRuleSet } from '../data/catalog/ruleset.js';
import { classData } from '../data/catalog/2014/ru/class-data.js';
import { averageRoll, hasTough, levelUpHp, parseHitDie, retroactiveConHp, rollHitDie } from './hp.js';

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
