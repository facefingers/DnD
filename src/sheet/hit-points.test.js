import { describe, expect, it } from 'vitest';
import { applyHpChange, storedNumber } from './hit-points.js';

describe('applyHpChange', () => {
    it('takes damage from temporary hit points first', () => {
        expect(applyHpChange({ hp: 9, temp: 3, max: 13 }, -5)).toEqual({ hp: 7, temp: 0 });
        expect(applyHpChange({ hp: 9, temp: 8, max: 13 }, -5)).toEqual({ hp: 9, temp: 3 });
    });

    it('never drops below zero', () => {
        expect(applyHpChange({ hp: 2, temp: 0, max: 13 }, -10)).toEqual({ hp: 0, temp: 0 });
    });

    it('heals up to the maximum and leaves temporary hit points alone', () => {
        expect(applyHpChange({ hp: 9, temp: 2, max: 13 }, 10)).toEqual({ hp: 13, temp: 2 });
    });
});

describe('storedNumber', () => {
    it('keeps a stored zero and falls back only when nothing is stored', () => {
        expect(storedNumber('0', 13)).toBe(0);
        expect(storedNumber(null, 13)).toBe(13);
    });
});
