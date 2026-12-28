import { describe, expect, it } from 'vitest';
import { inventoryColumns } from './columns.js';

const order = ['weapon', 'armor', 'tool', 'misc'];

describe('inventory columns', () => {
    it('splits by height until the player chooses', () => {
        expect(inventoryColumns(order, { weapon: 3, misc: 6 })).toEqual({ weapon: 0, armor: 0, tool: 0, misc: 1 });
    });

    it('keeps the chosen column', () => {
        expect(inventoryColumns(order, {}, { weapon: 1, armor: 1, tool: 1, misc: 0 })).toEqual({ weapon: 1, armor: 1, tool: 1, misc: 0 });
    });
});
