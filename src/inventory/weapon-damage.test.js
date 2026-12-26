import { describe, expect, it } from 'vitest';
import { readDamage, writeDamage } from './weapon-damage.js';

describe('weapon damage in a description', () => {
    it('reads the dice', () => {
        expect(readDamage('2к6 рубящий')).toEqual({ count: 2, sides: 6 });
        expect(readDamage('Damage: 1d8 piercing')).toEqual({ count: 1, sides: 8 });
        expect(readDamage('старый лук')).toEqual({ count: 0, sides: 0 });
    });

    it('replaces the dice and keeps the rest', () => {
        expect(writeDamage('Урон: 1к6 колющий', 2, 8)).toBe('Урон: 2к8 колющий');
        expect(writeDamage('1d6 piercing', 1, 10)).toBe('1d10 piercing');
    });

    it('adds dice to a description without them', () => {
        expect(writeDamage('колющий', 1, 8)).toBe('1к8 колющий');
        expect(writeDamage('', 0, 4, 'd')).toBe('1d4');
    });

    it('takes the dice out', () => {
        expect(writeDamage('1к6 колющий', 0, 0)).toBe('колющий');
        expect(writeDamage('колющий', 0, 0)).toBe('колющий');
    });
});
