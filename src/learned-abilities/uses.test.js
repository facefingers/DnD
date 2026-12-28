import { describe, expect, it } from 'vitest';
import { limitedUses, restSpent } from './uses.js';

const context = (classes, extra = {}) => ({ classes, edition: '2014', modifiers: { cha: 3 }, proficiency: 2, ...extra });

describe('limited features', () => {
    it('counts uses by class level', () => {
        expect(limitedUses('Ярость', context({ barbarian: 3 }))).toMatchObject({ max: 3, recharge: 'long' });
        expect(limitedUses('Channel Divinity (1/rest)', context({ cleric: 2 }))).toMatchObject({ max: 1, recharge: 'short' });
        expect(limitedUses('Бардовское вдохновение (d6)', context({ bard: 1 }))).toMatchObject({ max: 3 });
        expect(limitedUses('Везунчик', context({}))).toMatchObject({ max: 3, recharge: 'long' });
    });

    it('leaves passive features and the unlimited alone', () => {
        expect(limitedUses('Везучий', context({}))).toBeNull();
        expect(limitedUses('Ярость', context({ barbarian: 20 }))).toBeNull();
        expect(limitedUses('Ярость стихий', context({ druid: 7 }))).toBeNull();
    });

    it('gives back by the rest taken', () => {
        const spent = { rage: { spent: 2, recharge: 'long' }, ki: { spent: 3, recharge: 'short' }, wind: { spent: 2, recharge: 'long', oneOnShort: true } };
        expect(Object.values(restSpent(spent, 'short')).map(one => one.spent)).toEqual([2, 0, 1]);
        expect(restSpent(spent, 'long')).toEqual({});
    });
});
