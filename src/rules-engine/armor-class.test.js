import { describe, expect, it } from 'vitest';
import { loadEquipment } from '../data/catalog/reference.js';
import { sheetArmorClass } from './armor-class.js';

const { data: equipment } = await loadEquipment('2014', 'en');
const entry = (itemId, equipped = true) => ({ itemId, name: itemId, count: 1, equipped });
const ac = (scores, classIds, armor) => sheetArmorClass({ scores: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10, ...scores }, classIds, inventory: { armor }, equipment });

describe('armor class on the sheet', () => {
    it('unarmored is 10 + Dex, and follows a Dexterity increase', () => {
        expect(ac({ dex: 14 }, ['rogue'], [])).toBe(12);
        expect(ac({ dex: 16 }, ['rogue'], [])).toBe(13);
    });

    it('worn armor counts, carried armor does not', () => {
        expect(ac({ dex: 14 }, ['fighter'], [entry('chain-mail')])).toBe(16);
        expect(ac({ dex: 14 }, ['fighter'], [entry('chain-mail', false)])).toBe(12);
    });

    it('medium armor caps Dexterity at +2, a shield adds 2', () => {
        expect(ac({ dex: 18 }, ['cleric'], [entry('scale-mail'), entry('shield')])).toBe(14 + 2 + 2);
    });

    it('Barbarian and Monk unarmored defense follow Con and Wis', () => {
        expect(ac({ dex: 14, con: 16 }, ['barbarian'], [])).toBe(10 + 2 + 3);
        expect(ac({ dex: 14, wis: 16 }, ['monk'], [])).toBe(10 + 2 + 3);
        expect(ac({ dex: 14, wis: 16 }, ['monk'], [entry('shield')])).toBe(10 + 2 + 2);
    });

    it('a multiclass character takes the better unarmored defense', () => {
        expect(ac({ dex: 14, con: 16, wis: 8 }, ['monk', 'barbarian'], [])).toBe(15);
    });

    it('a hand-made armor item cannot be read, so the number is left alone', () => {
        expect(ac({ dex: 14 }, ['fighter'], [{ name: 'Dragon scale', equipped: true }])).toBeNull();
    });
});
