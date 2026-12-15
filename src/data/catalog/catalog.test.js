import { describe, expect, it } from 'vitest';
import { availableEditions, availableLocales, loadCatalog, resolveLocale } from './catalog.js';

const isNonEmptyObject = value => value && typeof value === 'object' && Object.keys(value).length > 0;

// Expected shape per Rules Edition; every available Locale of an edition must match it.
const SHAPES = {
    '2014': catalog => {
        expect(isNonEmptyObject(catalog.classes)).toBe(true);
        expect(isNonEmptyObject(catalog.races)).toBe(true);
        expect(isNonEmptyObject(catalog.backgrounds)).toBe(true);
        expect(isNonEmptyObject(catalog.alignments)).toBe(true);
        expect(Object.values(catalog.classes)[0]).toHaveProperty('name');
        expect(catalog.spells.wizard.length).toBeGreaterThan(0);
        expect(catalog.spells.wizard[0]).toMatchObject({ index: expect.any(String), name: expect.any(String), level: expect.any(Number) });
    },
    '2024': catalog => {
        for (const list of ['classes', 'species', 'backgrounds', 'traits']) {
            expect(Array.isArray(catalog.rules[list])).toBe(true);
            expect(catalog.rules[list].length).toBeGreaterThan(0);
        }
        expect(catalog.rules.classes[0]).toHaveProperty('index');
        expect(catalog.spells.wizard.length).toBeGreaterThan(0);
        expect(catalog.spells.wizard[0]).toMatchObject({ index: expect.any(String), name: expect.any(String), level: expect.any(Number) });
    }
};

describe('loadCatalog', () => {
    it('offers Russian for both Rules Editions', () => {
        expect(availableEditions().sort()).toEqual(['2014', '2024']);
        for (const edition of availableEditions()) expect(availableLocales(edition)).toContain('ru');
    });

    for (const edition of ['2014', '2024']) {
        for (const locale of availableLocales(edition)) {
            it(`loads ${edition}/${locale} with the expected shape`, async () => {
                SHAPES[edition](await loadCatalog(edition, locale));
            });
        }
    }

    it('serves Russian when the requested Locale has no catalog yet', async () => {
        expect(resolveLocale('2014', 'en')).toBe('ru');
        expect(await loadCatalog('2014', 'en')).toBe(await loadCatalog('2014', 'ru'));
    });

    it('loads each combination once', async () => {
        expect(await loadCatalog('2024', 'ru')).toBe(await loadCatalog('2024', 'ru'));
    });

    it('rejects an unknown Rules Edition', async () => {
        await expect(loadCatalog('2000', 'ru')).rejects.toThrow('Unknown Rules Edition');
    });
});

describe('English 2024 catalog', () => {
    const idsOf = list => list.map(entry => entry.index);

    it('is available alongside Russian', () => {
        expect(availableLocales('2024').sort()).toEqual(['en', 'ru']);
        expect(resolveLocale('2024', 'en')).toBe('en');
    });

    it('is English text', async () => {
        const { rules, spells } = await loadCatalog('2024', 'en');
        expect(rules.classes.find(c => c.index === 'wizard').name).toBe('Wizard');
        expect(rules.species.find(s => s.index === 'dwarf').name).toBe('Dwarf');
        expect(rules.backgrounds.find(b => b.index === 'sage').name).toBe('Sage');
        expect(spells.wizard.find(s => s.index === 'fire-bolt').name).toBe('Fire Bolt');
    });

    // Entry ids are the contract between Locales: saved Characters and the Creator refer to them.
    it('has the same entry ids as the Russian catalog (parity)', async () => {
        const en = await loadCatalog('2024', 'en');
        const ru = await loadCatalog('2024', 'ru');
        for (const list of ['classes', 'species', 'backgrounds', 'feats', 'traits']) {
            expect(idsOf(en.rules[list])).toEqual(idsOf(ru.rules[list]));
        }
        expect(Object.keys(en.spells)).toEqual(Object.keys(ru.spells));
        for (const classIndex of Object.keys(ru.spells)) {
            expect(idsOf(en.spells[classIndex])).toEqual(idsOf(ru.spells[classIndex]));
            expect(en.spells[classIndex].map(s => s.level)).toEqual(ru.spells[classIndex].map(s => s.level));
        }
    });
});
