import { describe, expect, it } from 'vitest';
import { loadCatalogSet } from './catalog-set.js';

describe('loadCatalogSet', () => {
    it('bundles what the features read, in the requested Locale', async () => {
        const en = await loadCatalogSet('en');
        expect(en.catalogLocales).toEqual({ '2014': 'en', '2024': 'en' });
        expect(en.classData.wizard.name).toBe('Wizard');
        expect(en.races.elf.name).toBe('Elf');
        expect(en.RULES_2024.species.find(s => s.index === 'elf').name).toBe('Elf');
        expect(en.SPELLS_CATALOG['2014'].wizard.length).toBeGreaterThan(0);
        expect(en.SPELLS_CATALOG['2024'].wizard.length).toBeGreaterThan(0);
        expect(Object.keys(en.alignments)).toHaveLength(9);
        expect(Object.keys(en.backgrounds)).toHaveLength(13);
    });

    it('differs between Locales but keeps the same ids', async () => {
        const [ru, en] = await Promise.all([loadCatalogSet('ru'), loadCatalogSet('en')]);
        expect(ru.classData.wizard.name).toBe('Волшебник');
        expect(Object.keys(ru.races)).toEqual(Object.keys(en.races));
        expect(ru.RULES_2024.classes.map(c => c.index)).toEqual(en.RULES_2024.classes.map(c => c.index));
    });

    it('switching back to a loaded Locale reuses the same catalog objects (no new request)', async () => {
        const first = await loadCatalogSet('ru');
        const second = await loadCatalogSet('ru');
        expect(second.classData).toBe(first.classData);
        expect(second.RULES_2024).toBe(first.RULES_2024);
    });
});
