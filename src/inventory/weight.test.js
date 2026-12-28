import { describe, expect, it } from 'vitest';
import { carriedWeight, carryingCapacity, weightLookup } from './weight.js';

const lookup = weightLookup([
    [{ index: 'arrow', name: 'Стрела', weight: 1 }, { index: 'explorers-pack', name: 'Набор путешественника', weight: null }],
    [{ index: 'arrow', name: 'Arrow', weight: 1 }, { index: 'greataxe', name: 'Greataxe', weight: 7 }]
]);

describe('carried weight', () => {
    it('finds items by name in either locale and counts pieces', () => {
        const inventory = { weapon: [{ name: 'greataxe', count: 2 }, { name: 'Стрела', count: 20 }], misc: [{ name: 'Набор путешественника' }] };
        expect(carriedWeight(inventory, {}, lookup)).toEqual({ total: 74, unknown: 0 });
    });

    it('prefers the typed weight, counts coins and reports items it cannot weigh', () => {
        const inventory = { misc: [{ name: 'Greataxe', weight: 1.5 }, { name: 'Письмо' }] };
        expect(carriedWeight(inventory, { gold: 90, silver: 10 }, lookup)).toEqual({ total: 3.5, unknown: 1 });
    });

    it('lets a character carry fifteen pounds per point of Strength', () => {
        expect(carryingCapacity(15)).toBe(225);
    });
});
