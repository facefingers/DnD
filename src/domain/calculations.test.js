import { describe, expect, it } from 'vitest';
import { calculateModifier, getProficiencyBonus, getSneakAttackDice, getSpellSlots } from './calculations.js';

describe('calculateModifier', () => {
    it.each([
        [1, -5], [3, -4], [8, -1], [9, -1], [10, 0], [11, 0],
        [12, 1], [15, 2], [16, 3], [18, 4], [20, 5], [30, 10]
    ])('score %i -> %i', (score, expected) => {
        expect(calculateModifier(score)).toBe(expected);
    });
});

describe('getProficiencyBonus', () => {
    it.each([
        [1, 2], [4, 2], [5, 3], [8, 3], [9, 4], [12, 4],
        [13, 5], [16, 5], [17, 6], [20, 6]
    ])('level %i -> +%i', (level, expected) => {
        expect(getProficiencyBonus(level)).toBe(expected);
    });
});

describe('getSneakAttackDice', () => {
    it.each([
        [1, 1], [2, 1], [3, 2], [4, 2], [5, 3], [10, 5], [11, 6], [19, 10], [20, 10]
    ])('level %i -> %id6', (level, expected) => {
        expect(getSneakAttackDice(level)).toBe(expected);
    });
});

describe('getSpellSlots (Arcane Trickster table)', () => {
    it.each([
        [1, [0, 0, 0, 0]], [2, [0, 0, 0, 0]], [3, [2, 0, 0, 0]], [4, [3, 0, 0, 0]], [6, [3, 0, 0, 0]],
        [7, [4, 2, 0, 0]], [10, [4, 3, 0, 0]], [13, [4, 3, 2, 0]], [16, [4, 3, 3, 0]], [19, [4, 3, 3, 1]], [20, [4, 3, 3, 1]]
    ])('level %i -> %j', (level, expected) => {
        expect(getSpellSlots(level)).toEqual(expected);
    });
});
