import { describe, expect, it, vi } from 'vitest';
import { fillBlankSpells } from './spell-details.js';

const catalog = { bard: [{ index: 'mending', name: 'Починка', level: 0 }] };
const details = { mending: { castingTime: '1 минута', range: 'Касание', duration: 'Мгновенная', components: ['В'], material: 'два магнита', description: ['Чинит разрыв.'], higherLevel: [] } };
const blank = { id: 1, name: 'Починка', level: 0, time: '', range: '', duration: '', description: '' };
const load = async () => details;

describe('spells saved with only a name', () => {
    it('get the card from the catalog', async () => {
        const [spell] = await fillBlankSpells([blank], catalog, load);
        expect(spell).toMatchObject({ id: 1, time: '1 минута', range: 'Касание', material: 'два магнита', description: 'Чинит разрыв.' });
    });

    it('are left alone once anything is written, or when the catalog does not know them', async () => {
        const loader = vi.fn(load);
        expect(await fillBlankSpells([{ ...blank, description: 'моё' }, { ...blank, name: 'Своё' }], catalog, loader)).toBeNull();
        expect(loader).not.toHaveBeenCalled();
    });
});
