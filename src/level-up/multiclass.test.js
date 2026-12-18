import { describe, expect, it } from 'vitest';
import { CLASS_PROGRESSION as P2014 } from '../data/catalog/2014/class-progression.js';
import { CLASS_PROGRESSION as P2024 } from '../data/catalog/2024/class-progression.js';
import { MULTICLASS_PREREQ, MULTICLASS_SLOTS, casterLevel, classLevels, combinedSlots, isMulticlassed, multiclassCheck, multiclassPreview, storedSlots } from './multiclass.js';
import { levelUpPreview } from './progression.js';

const rogue = { class: 'rogue', level: 3, str: 10, dex: 16, con: 10, int: 12, wis: 13, cha: 15 };

describe('class levels', () => {
    it('a single-class Character has one class at its level', () => {
        expect(classLevels(rogue)).toEqual({ rogue: 3 });
        expect(isMulticlassed(rogue)).toBe(false);
    });
    it('reads classLevels when present', () => {
        const mixed = { ...rogue, level: 5, classLevels: { rogue: 3, wizard: 2 } };
        expect(classLevels(mixed)).toEqual({ rogue: 3, wizard: 2 });
        expect(isMulticlassed(mixed)).toBe(true);
    });
});

describe('prerequisites', () => {
    it('every SRD class has a rule', () => {
        expect(Object.keys(MULTICLASS_PREREQ).sort()).toEqual(Object.keys(P2014).sort());
    });
    it('a Rogue (Dex 16, Cha 15) may take Bard but not Wizard', () => {
        expect(multiclassCheck(rogue, 'bard').ok).toBe(true);
        expect(multiclassCheck(rogue, 'wizard')).toEqual({ ok: false, missing: [{ classId: 'wizard', ability: 'int' }] });
    });
    it('also needs the current class prerequisite, and fighter takes Str or Dex', () => {
        expect(multiclassCheck({ ...rogue, dex: 12 }, 'bard').missing).toEqual([{ classId: 'rogue', ability: 'dex' }]);
        expect(multiclassCheck(rogue, 'fighter').ok).toBe(true);
        expect(multiclassCheck({ ...rogue, str: 10, dex: 10 }, 'fighter').missing.map(m => m.classId)).toContain('fighter');
    });
    it('a class the Character already has never needs a check', () => {
        expect(multiclassCheck({ ...rogue, dex: 8 }, 'rogue').ok).toBe(true);
    });
});

describe('caster level and slots', () => {
    it('counts paladin and ranger by half, rounded down in 2014 and up in 2024', () => {
        expect(casterLevel('2014', { paladin: 5, wizard: 3 })).toBe(5);
        expect(casterLevel('2024', { paladin: 5, wizard: 3 })).toBe(6);
        expect(casterLevel('2014', { fighter: 5, rogue: 5 })).toBe(0);
    });
    it('the combined table has 20 rows and grows', () => {
        expect(MULTICLASS_SLOTS).toHaveLength(20);
        MULTICLASS_SLOTS.forEach((row, i) => { if (i) expect(row.reduce((a, b) => a + b)).toBeGreaterThanOrEqual(MULTICLASS_SLOTS[i - 1].reduce((a, b) => a + b)); });
    });
    it('one casting class uses its own table', () => {
        expect(combinedSlots('2014', { rogue: 3, wizard: 3 }, P2014)).toEqual(P2014.wizard[2].spellcasting.slots);
        expect(combinedSlots('2014', { wizard: 5 }, P2014)).toEqual(P2014.wizard[4].spellcasting.slots);
    });
    it('several casting classes use the multiclass table', () => {
        expect(combinedSlots('2014', { cleric: 3, wizard: 2 }, P2014)).toEqual([4, 3, 2, 0, 0, 0, 0, 0, 0]);
        expect(combinedSlots('2024', { paladin: 4, bard: 1 }, P2024)).toEqual([4, 2, 0, 0, 0, 0, 0, 0, 0]);
    });
    it('non-casters give no slots and warlock pact slots are added', () => {
        expect(combinedSlots('2014', { fighter: 4, rogue: 4 }, P2014).every(n => n === 0)).toBe(true);
        const slots = combinedSlots('2014', { wizard: 3, warlock: 2 }, P2014);
        // wizard 3 gives 4 first-level slots, warlock 2 adds its 2 pact slots (first level)
        expect(slots.slice(0, 2)).toEqual([6, 2]);
    });
});

describe('preview adjusted for multiclassing', () => {
    it('proficiency bonus follows the total level and slots the combined table', () => {
        const wizardLevel1 = levelUpPreview({ edition: '2014', classId: 'wizard', level: 1, progression: P2014, featureText: {} });
        const adjusted = multiclassPreview(wizardLevel1, { edition: '2014', levelsBefore: { rogue: 3 }, levelsAfter: { rogue: 3, wizard: 1 }, progression: P2014 });
        expect(adjusted.profBonus).toEqual({ from: 2, to: 2, changed: false });
        expect(adjusted.slots.to).toEqual([2, 0, 0, 0, 0, 0, 0, 0, 0]);
        expect(adjusted.slots.changed).toBe(true);
        const fifth = multiclassPreview(wizardLevel1, { edition: '2014', levelsBefore: { rogue: 4 }, levelsAfter: { rogue: 4, wizard: 1 }, progression: P2014 });
        expect(fifth.profBonus).toEqual({ from: 2, to: 3, changed: true });
    });
    it('stores slots keeping used, capped at the new total', () => {
        expect(storedSlots([4, 3, 0, 0, 0, 0, 0, 0, 0], { 1: { total: 2, used: 5 }, 2: { total: 1, used: 1 } })).toEqual({ 1: { total: 4, used: 4 }, 2: { total: 3, used: 1 } });
    });
});
