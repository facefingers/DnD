import { describe, expect, it } from 'vitest';
import { filterStats } from './stat-search.js';

const entries = [
    { key: 'stealth', search: 'Скрытность Stealth' },
    { key: 'dex-save', search: 'Спасбросок: Ловкость Dexterity saving throw save' },
    { key: 'dex-check', search: 'Проверка: Ловкость Dexterity check' }
];
const keys = query => filterStats(entries, query).map(entry => entry.key);

describe('filterStats', () => {
    it('matches Russian and English names, ignoring case', () => {
        expect(keys('СКРЫТ')).toEqual(['stealth']);
        expect(keys('steal')).toEqual(['stealth']);
    });
    it('needs every word, in any order', () => {
        expect(keys('save dex')).toEqual(['dex-save']);
        expect(keys('ловк спас')).toEqual(['dex-save']);
    });
    it('lists everything for an empty query and nothing for an unknown one', () => {
        expect(keys('  ')).toHaveLength(3);
        expect(keys('zzz')).toEqual([]);
    });
});
