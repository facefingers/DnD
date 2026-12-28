import { describe, expect, it } from 'vitest';
import { hitDiceAfterLongRest } from './hit-dice.js';

describe('Hit Dice on a long rest', () => {
    it('gives back half in 2014, at least one', () => {
        expect(hitDiceAfterLongRest(0, 5, '2014')).toBe(2);
        expect(hitDiceAfterLongRest(0, 1, '2014')).toBe(1);
        expect(hitDiceAfterLongRest(4, 5, '2014')).toBe(5);
    });

    it('gives back all in 2024', () => {
        expect(hitDiceAfterLongRest(0, 5, '2024')).toBe(5);
    });
});
