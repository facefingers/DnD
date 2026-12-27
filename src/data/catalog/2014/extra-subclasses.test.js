import { describe, expect, it } from 'vitest';
import { loadClassFeatures } from '../reference.js';

const ids = async (books, classId) => (await loadClassFeatures('2014', 'ru', books)).data[classId].subclasses.map(sub => sub.index);

describe('extra subclasses', () => {
    it('always offers the Player’s Handbook ones', async () => {
        expect(await ids([], 'barbarian')).toEqual(['berserker', 'totem-warrior']);
        expect((await ids([], 'wizard')).length).toBe(8);
    });

    it('adds Xanathar and Tasha only when allowed', async () => {
        expect(await ids(['xge'], 'barbarian')).toContain('zealot');
        expect(await ids(['xge'], 'barbarian')).not.toContain('beast');
        expect(await ids(['tce'], 'barbarian')).toContain('beast');
    });
});
