import { beforeEach, describe, expect, it } from 'vitest';
import { createStorage, parseCharacterImport } from './storage.js';

// In-memory fake with the same surface as browser localStorage.
function fakeBackend(initial = {}) {
    const map = new Map(Object.entries(initial));
    return {
        map,
        getItem: key => (map.has(key) ? map.get(key) : null),
        setItem: (key, value) => { map.set(key, String(value)); },
        removeItem: key => { map.delete(key); },
        get length() { return map.size; },
        key: index => [...map.keys()][index] ?? null
    };
}

const rix = { id: 'rix', name: 'Rix', level: 3, hpMax: 20 };
const rixTabaxi = { id: 'rix-tabaxi', name: 'Rix Tabaxi', level: 5, hpMax: 30 };

let backend;
let store;
beforeEach(() => {
    backend = fakeBackend();
    store = createStorage(backend);
});

describe('characters', () => {
    it('loadCharacters is null before anything is saved, list is empty', () => {
        expect(store.loadCharacters()).toBeNull();
        expect(store.listCharacters()).toEqual([]);
    });

    it('saves in the legacy format and loads back', () => {
        store.saveCharacters([rix, rixTabaxi], 'rix');
        expect(JSON.parse(backend.getItem('characters'))).toEqual([rix, rixTabaxi]);
        expect(backend.getItem('activeCharacterId')).toBe('rix');
        expect(store.loadCharacters()).toEqual([rix, rixTabaxi]);
        expect(store.listCharacters()).toHaveLength(2);
        expect(store.loadActiveCharacterId()).toBe('rix');
    });

    it('loads characters saved by the old code', () => {
        const legacy = fakeBackend({ characters: JSON.stringify([rix]), activeCharacterId: 'rix' });
        const legacyStore = createStorage(legacy);
        expect(legacyStore.listCharacters()).toEqual([rix]);
        expect(legacyStore.loadActiveCharacterId()).toBe('rix');
    });

    it('saveCharacters without an active id leaves the active id alone', () => {
        store.saveCharacters([rix], 'rix');
        store.saveCharacters([rix, rixTabaxi]);
        expect(store.loadActiveCharacterId()).toBe('rix');
    });

    it('deleteCharacter removes it from the list and keeps its data keys', () => {
        store.saveCharacters([rix, rixTabaxi], 'rix');
        backend.setItem('rix-tabaxi-hp', '12');
        expect(store.deleteCharacter('rix-tabaxi')).toEqual([rix]);
        expect(store.listCharacters()).toEqual([rix]);
        expect(backend.getItem('rix-tabaxi-hp')).toBe('12');
    });
});

describe('settings', () => {
    it('is null when nothing is saved', () => {
        expect(store.loadSettings()).toBeNull();
    });

    it('round-trips', () => {
        store.saveSettings({ darkTheme: false, language: 'en' });
        expect(JSON.parse(backend.getItem('appSettings'))).toEqual({ darkTheme: false, language: 'en' });
        expect(store.loadSettings()).toEqual({ darkTheme: false, language: 'en' });
    });

    it('drops a corrupted value', () => {
        backend.setItem('appSettings', '{not json');
        expect(store.loadSettings()).toBeNull();
        expect(backend.getItem('appSettings')).toBeNull();
    });
});

describe('export / import', () => {
    beforeEach(() => {
        store.saveCharacters([rix, rixTabaxi], 'rix');
        backend.setItem('rix-hp', '15');
        backend.setItem('rix-notes', '["a"]');
        backend.setItem('rix-tabaxi-hp', '99');
    });

    it('returns null for an unknown character', () => {
        expect(store.exportCharacter('nope')).toBeNull();
    });

    it('exports only that character\'s keys, even when another id shares the prefix', () => {
        const payload = store.exportCharacter('rix');
        expect(payload.format).toBe('dnd-character-sheet');
        expect(payload.character).toEqual(rix);
        expect(payload.data.hp).toBe('15');
        expect(payload.data.notes).toBe('["a"]');
        expect(Object.keys(payload.data).some(k => k.startsWith('tabaxi'))).toBe(false);
    });

    it('fills in values the app shows by default', () => {
        const payload = store.exportCharacter('rix-tabaxi');
        expect(payload.data['hit-dice']).toBe('5');
        expect(JSON.parse(payload.data.inventory)).toBeTypeOf('object');
        expect(store.exportCharacter('rix').data['hit-dice']).toBe('3');
    });

    it('round-trips into a fresh storage', () => {
        const payload = store.exportCharacter('rix');
        const result = parseCharacterImport(JSON.stringify(payload));
        expect(result.ok).toBe(true);

        const otherBackend = fakeBackend();
        const other = createStorage(otherBackend);
        const list = other.importCharacter(result.payload);
        expect(list).toEqual([rix]);
        expect(other.listCharacters()).toEqual([rix]);
        expect(otherBackend.getItem('rix-hp')).toBe('15');
        expect(otherBackend.getItem('rix-notes')).toBe('["a"]');
        expect(other.exportCharacter('rix').data).toEqual(payload.data);
    });

    it('import replaces the existing character wholesale and leaves others alone', () => {
        backend.setItem('rix-stale', 'old');
        const payload = store.exportCharacter('rix');
        payload.character = { ...rix, name: 'Renamed' };
        payload.data = { hp: '1' };
        store.importCharacter(payload);
        expect(store.listCharacters().map(c => c.name)).toEqual(['Renamed', 'Rix Tabaxi']);
        expect(backend.getItem('rix-hp')).toBe('1');
        expect(backend.getItem('rix-stale')).toBeNull();
        expect(backend.getItem('rix-notes')).toBeNull();
        expect(backend.getItem('rix-tabaxi-hp')).toBe('99');
    });
});

describe('parseCharacterImport', () => {
    const valid = { format: 'dnd-character-sheet', schemaVersion: 1, character: rix, data: { hp: '1' } };

    it.each([
        ['not json', '{oops'],
        ['wrong format', JSON.stringify({ ...valid, format: 'other' })],
        ['wrong version', JSON.stringify({ ...valid, schemaVersion: 2 })],
        ['no character id', JSON.stringify({ ...valid, character: { name: 'x' } })],
        ['non-string data', JSON.stringify({ ...valid, data: { hp: 1 } })]
    ])('rejects %s', (_, text) => {
        expect(parseCharacterImport(text).ok).toBe(false);
    });

    it('accepts a valid file', () => {
        expect(parseCharacterImport(JSON.stringify(valid)).ok).toBe(true);
    });
});
