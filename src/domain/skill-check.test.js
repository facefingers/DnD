import { describe, expect, it } from 'vitest';
import { skillBonusParts } from './skill-check.js';

const parts = extra => skillBonusParts({ mod: 3, proficiencyBonus: 2, ...extra });

describe('skillBonusParts', () => {
    it('covers ability checks and saving throws: the modifier, plus the Proficiency Bonus for a proficient save', () => {
        expect(parts({ hasProficiency: false }).total).toBe(3);
        expect(parts({ hasProficiency: true }).total).toBe(5);
    });
    it('is the ability modifier alone without proficiency', () => {
        expect(parts()).toEqual({ mod: 3, multiplier: 0, source: null, proficiency: 0, total: 3, bonuses: [] });
    });
    it('adds the Proficiency Bonus once for proficiency and twice for expertise', () => {
        expect(parts({ hasProficiency: true })).toMatchObject({ source: 'proficiency', proficiency: 2, total: 5 });
        expect(parts({ hasProficiency: true, hasExpertise: true })).toMatchObject({ source: 'expertise', proficiency: 4, total: 7 });
    });
    it('takes a custom source only when it beats the multiplier already there', () => {
        const tools = { name: 'Gloves', multiplier: 2 };
        expect(parts({ hasProficiency: true, sources: [tools] })).toMatchObject({ source: tools, total: 7 });
        expect(parts({ hasExpertise: true, sources: [tools] })).toMatchObject({ source: 'expertise', total: 7 });
    });
    it('adds every flat bonus on top, without touching the multiplier', () => {
        const ring = { bonus: 2 }, charm = { multiplier: 0, bonus: -1 };
        const parts = skillBonusParts({ mod: 1, proficiencyBonus: 2, hasProficiency: true, sources: [ring, charm] });
        expect(parts).toMatchObject({ multiplier: 1, source: 'proficiency', total: 4, bonuses: [ring, charm] });
    });

    it('rounds a half multiplier down and keeps negative modifiers', () => {
        expect(skillBonusParts({ mod: -1, proficiencyBonus: 3, sources: [{ multiplier: 0.5 }] })).toMatchObject({ proficiency: 1, total: 0 });
    });
});
