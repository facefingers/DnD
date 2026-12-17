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

    it('serves English text, and says so, when the Locale has no translation', async () => {
        const result = await loadSpellDetails('2024', 'de');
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

// ---- Russian ----
const digits = text => (String(text).match(/\d+/g) || []).sort().join(',');
const dice = text => (String(text).match(/\d+d\d+/g) || []).sort().join(',');
const latinWords = text => String(text).replace(/\d+d\d+/g, '').match(/[A-Za-z]{2,}/g) || [];
const cyrillic = /[А-Яа-яЁё]/;
// Typos in the SRD data itself (the English text is wrong, the Russian has the intended value), so the
// number and dice comparison is skipped for these spells: 2014 moonbeam says "1dl0" for 1d10, and 2014 symbol "10d 10".
const SOURCE_TYPOS = new Set(['2014/moonbeam', '2014/symbol']);
// Equipment descriptions with a typo in the English source: 2024 glass bottle says "11/2 pints" for 1½.
const EQUIPMENT_SOURCE_TYPOS = new Set(['2024/bottle-glass']);

describe('Russian spell details', () => {
    for (const edition of EDITIONS) {
        describe(edition, () => {
            it('cover the same spells as English and keep the structured fields', async () => {
                const en = (await loadSpellDetails(edition, 'en')).data;
                const { locale, data: ru } = await loadSpellDetails(edition, 'ru');
                expect(locale).toBe('ru');
                expect(Object.keys(ru)).toEqual(Object.keys(en));
                for (const [index, spell] of Object.entries(ru)) {
                    const { name, castingTime, range, duration, material, description, higherLevel, ...structured } = spell;
                    const { name: _n, castingTime: _c, range: _r, duration: _d, material: _m, description: _de, higherLevel: _h, ...enStructured } = en[index];
                    expect(structured, index).toEqual(enStructured);
                }
            });

            it('use the name from the Russian spell lists', async () => {
                const { data: ru } = await loadSpellDetails(edition, 'ru');
                const catalog = await loadCatalog(edition, 'ru');
                for (const listed of Object.values(catalog.spells).flat()) expect(ru[listed.index].name, listed.index).toBe(listed.name);
            });

            it('keep every number and dice expression, and leave no English words', async () => {
                const en = (await loadSpellDetails(edition, 'en')).data;
                const { data: ru } = await loadSpellDetails(edition, 'ru');
                for (const [index, spell] of Object.entries(ru)) {
                    const pairs = [['name', en[index].name, spell.name]];
                    for (const field of ['castingTime', 'range', 'duration', 'material']) {
                        if (en[index][field] === null) expect(spell[field], `${index}.${field}`).toBeNull();
                        else pairs.push([field, en[index][field], spell[field]]);
                    }
                    for (const field of ['description', 'higherLevel']) {
                        expect(spell[field].length, `${index}.${field} paragraphs`).toBe(en[index][field].length);
                        en[index][field].forEach((paragraph, i) => pairs.push([`${field}[${i}]`, paragraph, spell[field][i]]));
                    }
                    for (const [field, from, to] of pairs) {
                        const where = `${index}.${field}`;
                        expect(typeof to, where).toBe('string');
                        // A table separator row such as |---|---| has no words to translate.
                        if (/[A-Za-z]/.test(from)) expect(cyrillic.test(to), `${where} is Russian`).toBe(true);
                        if (!SOURCE_TYPOS.has(`${edition}/${index}`)) {
                            if (field !== 'name') expect(digits(to), `${where} numbers`).toBe(digits(from));
                            expect(dice(to), `${where} dice`).toBe(dice(from));
                        }
                        expect(latinWords(to), `${where} English words`).toEqual([]);
                    }
                }
            });
        });
    }
});

describe('Russian equipment', () => {
    for (const edition of EDITIONS) {
        it(`${edition} has a Russian name and description for every item and keeps the numbers`, async () => {
            const en = (await loadEquipment(edition, 'en')).data;
            const { locale, data: ru } = await loadEquipment(edition, 'ru');
            expect(locale).toBe('ru');
            expect(ru.map(item => item.index)).toEqual(en.map(item => item.index));
            ru.forEach((item, i) => {
                const { name, description, ...structured } = item;
                const { name: enName, description: enDescription, ...enStructured } = en[i];
                expect(structured, item.index).toEqual(enStructured);
                expect(cyrillic.test(name), `${item.index} name is Russian`).toBe(true);
                expect(latinWords(name), `${item.index} English words`).toEqual([]);
                expect(digits(name), `${item.index} numbers`).toBe(digits(enName));
                expect(description.length, `${item.index} paragraphs`).toBe(enDescription.length);
                description.forEach((paragraph, k) => {
                    const where = `${item.index} description[${k}]`;
                    if (/[A-Za-z]/.test(enDescription[k])) expect(cyrillic.test(paragraph), `${where} is Russian`).toBe(true);
                    if (!EQUIPMENT_SOURCE_TYPOS.has(`${edition}/${item.index}`)) expect(digits(paragraph), `${where} numbers`).toBe(digits(enDescription[k]));
                    expect(dice(paragraph), `${where} dice`).toBe(dice(enDescription[k]));
                    expect(latinWords(paragraph), `${where} English words`).toEqual([]);
                });
            });
        });
    }
});
