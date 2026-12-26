import { describe, expect, it } from 'vitest';
import { affordableScore, remainingPoints } from './point-buy.js';

describe('Point Buy', () => {
    it('counts the points left', () => {
        expect(remainingPoints([8, 8, 8, 8, 8, 8])).toBe(27);
        expect(remainingPoints([15, 14, 13, 12, 10, 8])).toBe(0);
    });

    it('keeps a score inside 8 to 15', () => {
        expect(affordableScore([8, 8, 8, 8, 8, 8], 0, 815)).toBe(15);
        expect(affordableScore([8, 8, 8, 8, 8, 8], 0, 3)).toBe(8);
    });

    it('stops at what the points left can buy', () => {
        expect(affordableScore([15, 15, 15, 8, 8, 8], 3, 15)).toBe(8);
        expect(affordableScore([15, 15, 13, 8, 8, 8], 3, 15)).toBe(12);
    });
});
