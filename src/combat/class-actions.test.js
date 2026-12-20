import { describe, expect, it } from 'vitest';
import { classActionIds } from './class-actions.js';

describe('class actions on the Combat tab', () => {
    it('a Rogue gets Cunning Action from level 2', () => {
        expect(classActionIds({ rogue: 1 })).toEqual([]);
        expect(classActionIds({ rogue: 2 })).toEqual(['cunning-action']);
        expect(classActionIds({ rogue: 3 })).toEqual(['cunning-action']);
    });

    it('other classes get none, a multiclass Rogue counts its Rogue levels', () => {
        expect(classActionIds({ fighter: 5 })).toEqual([]);
        expect(classActionIds({})).toEqual([]);
        expect(classActionIds()).toEqual([]);
        expect(classActionIds({ fighter: 4, rogue: 1 })).toEqual([]);
        expect(classActionIds({ fighter: 1, rogue: 2 })).toEqual(['cunning-action']);
    });
});
