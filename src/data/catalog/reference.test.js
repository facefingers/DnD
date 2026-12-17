import { describe, expect, it } from 'vitest';
import { loadCatalog } from './catalog.js';
import { loadEquipment, loadSpellDetails } from './reference.js';

const EDITIONS = ['2014', '2024'];
const SCHOOLS = ['abjuration', 'conjuration', 'divination', 'enchantment', 'evocation', 'illusion', 'necromancy', 'transmutation'];

describe('spell details', () => {
    for (const edition of EDITIONS) {
        describe(edition, () => {
            it('have the shared shape for every spell', async () => {
                const { locale, data } = await loadSpellDetails(edition, 'en');
                expect(locale).toBe('en');
                for (const [index, spell] of Object.entries(data)) {
                    expect(spell.index).toBe(index);
                    expect(spell, index).toMatchObject({
                        name: expect.any(String),
                        level: expect.any(Number),
                        castingTime: expect.any(String),
                        range: expect.any(String),
                        duration: expect.any(String),
                        concentration: expect.any(Boolean),
                        ritual: expect.any(Boolean)
                    });
                    expect(SCHOOLS, index).toContain(spell.school);
                    expect(spell.components.length, index).toBeGreaterThan(0);
                    expect(spell.description.length, index).toBeGreaterThan(0);
                    expect(Array.isArray(spell.higherLevel), index).toBe(true);
                }
            });

            it('cover every spell in the class spell lists', async () => {
                const { data } = await loadSpellDetails(edition, 'en');
                const catalog = await loadCatalog(edition, 'en');
                const missing = Object.values(catalog.spells).flat().filter(spell => !data[spell.index]).map(spell => spell.index);
                expect(missing).toEqual([]);
            });

            it('agree with the class spell lists on name and level', async () => {
                const { data } = await loadSpellDetails(edition, 'en');
                const catalog = await loadCatalog(edition, 'en');
                for (const spell of Object.values(catalog.spells).flat()) {
                    expect(data[spell.index], spell.index).toMatchObject({ name: spell.name, level: spell.level });
                }
            });
        });
    }

    it('serves English text, and says so, when Russian is requested', async () => {
        const result = await loadSpellDetails('2024', 'ru');
        expect(result.locale).toBe('en');
        expect(result.data).toBe((await loadSpellDetails('2024', 'en')).data);
    });

    it('rejects an unknown Rules Edition', async () => {
        await expect(loadSpellDetails('2000', 'en')).rejects.toThrow('Unknown Rules Edition');
    });
});

describe('equipment catalog', () => {
    for (const edition of EDITIONS) {
        describe(edition, () => {
            it('has unique ids and the shared shape', async () => {
                const { data } = await loadEquipment(edition, 'en');
                expect(new Set(data.map(item => item.index)).size).toBe(data.length);
                for (const item of data) {
                    expect(item, item.index).toMatchObject({ name: expect.any(String), category: expect.any(String), categories: expect.any(Array) });
                    expect(Array.isArray(item.properties), item.index).toBe(true);
                    expect(Array.isArray(item.description), item.index).toBe(true);
                }
            });

            it('has the starting weapons and armor with the numbers the app computes with', async () => {
                const { data } = await loadEquipment(edition, 'en');
                const byIndex = Object.fromEntries(data.map(item => [item.index, item]));
                expect(byIndex.longsword).toMatchObject({ category: 'weapon', cost: { quantity: 15, unit: 'gp' }, weight: 3, damage: { dice: '1d8', type: 'slashing' } });
                expect(byIndex['chain-mail']).toMatchObject({ category: 'armor', armorClass: { base: 16, dexBonus: false }, stealthDisadvantage: true });
                expect(byIndex['leather-armor'].armorClass.dexBonus).toBe(true);
            });

            it('gives every weapon damage and every armor an armor class', async () => {
                const { data } = await loadEquipment(edition, 'en');
                for (const item of data.filter(entry => entry.category === 'armor')) expect(item.armorClass, item.index).not.toBeNull();
                // The 2014 Net is the one SRD weapon that deals no damage.
                for (const item of data.filter(entry => entry.category === 'weapon' && entry.index !== 'net')) expect(item.damage, item.index).not.toBeNull();
            });
        });
    }
});
