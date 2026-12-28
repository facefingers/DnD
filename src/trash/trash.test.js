import { describe, expect, it } from 'vitest';
import { addEntry } from './trash.js';

describe('recently deleted', () => {
    it('keeps the last twenty, newest first', () => {
        let list = [];
        for (let i = 0; i < 25; i++) list = addEntry(list, i);
        expect(list).toHaveLength(20);
        expect(list[0]).toBe(24);
    });
});
