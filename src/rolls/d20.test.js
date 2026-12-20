import { describe, expect, it } from 'vitest';
import { isCrit, isFumble, rollD20 } from './d20.js';

// A "random" that yields the given d20 faces in order (face f comes from (f - 1) / 20).
const faces = (...values) => { let i = 0; return () => (values[i++] - 1) / 20 + 0.001; };

describe('rollD20', () => {
    it('a plain roll is one die', () => {
        expect(rollD20(null, faces(13))).toEqual({ mode: null, rolls: [13], kept: 13 });
    });

    it('advantage rolls two dice and keeps the larger', () => {
        expect(rollD20('adv', faces(10, 17))).toEqual({ mode: 'adv', rolls: [10, 17], kept: 17 });
        expect(rollD20('adv', faces(17, 10)).kept).toBe(17);
    });

    it('disadvantage rolls two dice and keeps the smaller', () => {
        expect(rollD20('dis', faces(10, 17))).toEqual({ mode: 'dis', rolls: [10, 17], kept: 10 });
        expect(rollD20('dis', faces(17, 10)).kept).toBe(10);
    });

    it('equal dice keep that value', () => {
        expect(rollD20('adv', faces(8, 8)).kept).toBe(8);
    });

    it('every face from 1 to 20 is reachable', () => {
        expect(rollD20(null, () => 0).kept).toBe(1);
        expect(rollD20(null, () => 0.999999).kept).toBe(20);
    });
});

describe('crit on the kept die', () => {
    it('advantage with a 20 and a 3 is a crit', () => {
        expect(isCrit(rollD20('adv', faces(3, 20)).kept)).toBe(true);
    });

    it('disadvantage with a 20 and a 3 is not a crit', () => {
        const { kept } = rollD20('dis', faces(3, 20));
        expect(isCrit(kept)).toBe(false);
        expect(isFumble(kept)).toBe(false);
    });

    it('disadvantage with a 1 and a 15 is a fumble; advantage is not', () => {
        expect(isFumble(rollD20('dis', faces(15, 1)).kept)).toBe(true);
        expect(isFumble(rollD20('adv', faces(15, 1)).kept)).toBe(false);
    });
});
