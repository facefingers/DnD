import { describe, expect, it } from 'vitest';
import { RIX_SEED } from './rix.js';
import { RIX_CONVERTED_SEED } from './rix-converted.js';
import { getAllSeeds, getConvertedSeeds, getSeed } from './seeds.js';
import { createStorage, parseCharacterImport } from '../storage/storage.js';

function fakeBackend() {
    const map = new Map();
    return { getItem: k => map.has(k) ? map.get(k) : null, setItem: (k, v) => map.set(k, String(v)), removeItem: k => map.delete(k), get length() { return map.size; }, key: i => [...map.keys()][i] ?? null };
}

describe('converted Rix', () => {
    const copy = RIX_CONVERTED_SEED.character;

    it('is a separate Character with the same numbers as the original', () => {
        expect(copy.id).not.toBe(RIX_SEED.character.id);
        for (const key of ['race', 'class', 'level', 'str', 'dex', 'con', 'int', 'wis', 'cha', 'hpMax', 'ac']) expect(copy[key]).toBe(RIX_SEED.character[key]);
        expect(getConvertedSeeds()).toContain(RIX_CONVERTED_SEED);
    });

    it('is not a pinned seed, so the original stays the only one with hand-written content', () => {
        expect(getSeed(copy.id)).toBeNull();
        expect(getAllSeeds().map(seed => seed.character.id)).toEqual(['rix-tabaxi']);
        expect(RIX_CONVERTED_SEED.pinned).toBeUndefined();
    });

    it('keeps its content as stored data in the shapes the app reads', () => {
        const data = RIX_CONVERTED_SEED.data();
        expect(Object.values(data).every(value => typeof value === 'string')).toBe(true);
        const spells = JSON.parse(data.spells);
        expect(spells.filter(spell => spell.level === 0)).toHaveLength(3);
        expect(spells.filter(spell => spell.level === 1)).toHaveLength(3);
        expect(JSON.parse(data['custom-slots'])).toEqual({ 1: { total: 2, used: 0 } });
        expect(JSON.parse(data['learned-abilities']).length).toBeGreaterThan(5);
        const weapons = JSON.parse(data.inventory).weapon;
        expect(weapons.find(item => item.name === 'Кинжал').itemId).toBe('dagger');
        expect(copy.expertiseSkills.every(skill => copy.skillProficiencies.includes(skill))).toBe(true);
    });

    it('exports and imports through the app format', () => {
        const store = createStorage(fakeBackend());
        store.saveCharacters([copy]);
        Object.entries(RIX_CONVERTED_SEED.data()).forEach(([suffix, value]) => store.setItem(`${copy.id}-${suffix}`, value));
        const exported = store.exportCharacter(copy.id);
        const parsed = parseCharacterImport(JSON.stringify(exported));
        expect(parsed.ok).toBe(true);
        expect(parsed.payload.character).toEqual(exported.character);
    });
});
