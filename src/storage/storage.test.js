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
const snapshot = backend => JSON.stringify([...backend.map.entries()].sort());
const doc = (backend, key) => JSON.parse(backend.getItem(key));

const rix = { id: 'rix', name: 'Rix', level: 3, hpMax: 20 };
const rixTabaxi = { id: 'rix-tabaxi', name: 'Rix Tabaxi', level: 5, hpMax: 30 };

// Old keys shaped like the ones the app wrote before the versioned documents.
function legacyData() {
    return {
        characters: JSON.stringify([rix, rixTabaxi]),
        activeCharacterId: 'rix-tabaxi',
        appSettings: JSON.stringify({ darkTheme: false, language: 'en' }),
        activeTab: 'combat',
        skillsOnlyProficient: 'true',
        'rix-hp': '15',
        'rix-temp-hp': '4',
        'rix-exhaustion': '2',
        'rix-hit-dice': '2',
        'rix-inspiration-player': 'true',
        'rix-inspiration-dm': 'false',
        'rix-spells': JSON.stringify([{ name: 'Свет' }]),
        'rix-spell-slot-0': 'checked',
        'rix-spell-slot-1': 'unchecked',
        'rix-notes': JSON.stringify({ a: 'b' }),
        'rix-money': JSON.stringify({ platinum: 0, gold: 12, silver: 3, copper: 0 }),
        'rix-inventory': JSON.stringify({ weapon: [{ name: 'Рапира' }], armor: [] }),
        'rix-inventory-category-order': JSON.stringify(['weapon', 'armor']),
        'rix-learned-abilities': JSON.stringify([{ name: 'Тихий шаг' }]),
        'rix-conditions': JSON.stringify(['poisoned']),
        'rix-tab-order': JSON.stringify(['stats', 'combat']),
        'rix-notes-module-order': JSON.stringify(['a', 'b']),
        'rix-card-order-stats': JSON.stringify(['x']),
        'rix-events': JSON.stringify([{ id: 1 }]),
        'rix-custom-slots': JSON.stringify({ 1: 2 }),
        'rix-tabaxi-hp': '99'
    };
}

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

    it('saves one versioned document per character plus an app document', () => {
        store.saveCharacters([rix, rixTabaxi], 'rix');
        expect(doc(backend, 'dnd:character:rix')).toMatchObject({ schemaVersion: 1, id: 'rix', character: rix });
        expect(doc(backend, 'dnd:character:rix-tabaxi').character).toEqual(rixTabaxi);
        expect(doc(backend, 'dnd:app')).toMatchObject({ schemaVersion: 1, characterIds: ['rix', 'rix-tabaxi'], activeCharacterId: 'rix' });
        expect(store.loadCharacters()).toEqual([rix, rixTabaxi]);
        expect(store.loadActiveCharacterId()).toBe('rix');
    });

    it('survives a restart (new storage over the same backend)', () => {
        store.saveCharacters([rix], 'rix');
        store.setItem('rix-hp', '7');
        const again = createStorage(backend);
        expect(again.listCharacters()).toEqual([rix]);
        expect(again.getItem('rix-hp')).toBe('7');
    });

    it('saveCharacters without an active id leaves the active id alone', () => {
        store.saveCharacters([rix], 'rix');
        store.saveCharacters([rix, rixTabaxi]);
        expect(store.loadActiveCharacterId()).toBe('rix');
    });

    it('deleteCharacter drops it from the list and keeps its document', () => {
        store.saveCharacters([rix, rixTabaxi], 'rix');
        store.setItem('rix-tabaxi-hp', '12');
        store.deleteCharacter('rix-tabaxi');
        expect(store.listCharacters()).toEqual([rix]);
        expect(store.getItem('rix-tabaxi-hp')).toBe('12');
        expect(backend.getItem('dnd:character:rix-tabaxi')).not.toBeNull();
    });

    it('values written before a new character is saved are adopted by saveCharacters', () => {
        store.saveCharacters([rix], 'rix');
        store.setItem('char-new-hp', '9');
        store.setItem('char-new-notes', '["n"]');
        store.saveCharacters([rix, { id: 'char-new', name: 'New', level: 1, hpMax: 9 }], 'char-new');
        expect(store.getItem('char-new-hp')).toBe('9');
        expect(doc(backend, 'dnd:character:char-new').data).toEqual({ hp: '9', notes: '["n"]' });
    });

    it('keeps ids that share a prefix apart', () => {
        store.saveCharacters([rix, rixTabaxi], 'rix');
        store.setItem('rix-hp', '1');
        store.setItem('rix-tabaxi-hp', '2');
        expect(store.getItem('rix-hp')).toBe('1');
        expect(store.getItem('rix-tabaxi-hp')).toBe('2');
    });

    it('get / set / remove go through the document', () => {
        store.saveCharacters([rix], 'rix');
        store.setItem('rix-hp', 5);
        expect(store.getItem('rix-hp')).toBe('5');
        store.removeItem('rix-hp');
        expect(store.getItem('rix-hp')).toBeNull();
        expect(backend.getItem('rix-hp')).toBeNull();
    });
});

describe('settings and globals', () => {
    it('settings are null until saved, then round-trip through the app document', () => {
        expect(store.loadSettings()).toBeNull();
        store.saveSettings({ darkTheme: false });
        expect(doc(backend, 'dnd:app').appSettings).toEqual({ darkTheme: false });
        expect(store.loadSettings()).toEqual({ darkTheme: false });
    });

    it('active tab and skills filter live in the app document', () => {
        store.setItem('activeTab', 'magic');
        store.setItem('skillsOnlyProficient', 'true');
        expect(doc(backend, 'dnd:app').globals).toEqual({ activeTab: 'magic', skillsOnlyProficient: 'true' });
        expect(store.getItem('activeTab')).toBe('magic');
        store.removeItem('activeTab');
        expect(store.getItem('activeTab')).toBeNull();
    });

    it('starts with an empty app document when it is corrupted', () => {
        backend.setItem('dnd:app', '{oops');
        const broken = createStorage(backend);
        expect(broken.listCharacters()).toEqual([]);
        expect(broken.loadSettings()).toBeNull();
    });
});

// The state after the owner's migration: versioned documents plus the old keys still lying around.
function migratedBackend() {
    const migrated = fakeBackend(legacyData());
    createStorage(migrated).saveCharacters([rix, rixTabaxi], 'rix-tabaxi');
    createStorage(migrated).saveSettings({ darkTheme: false, language: 'en' });
    return migrated;
}

describe('old keys', () => {
    it('are no longer read: nothing is migrated from them', () => {
        const old = createStorage(fakeBackend(legacyData()));
        expect(old.listCharacters()).toEqual([]);
        expect(old.loadCharacters()).toBeNull();
        expect(old.loadActiveCharacterId()).toBeNull();
        expect(old.loadSettings()).toBeNull();
        expect(old.getItem('activeTab')).toBeNull();
    });

    it('keep working data in the documents after the old keys change', () => {
        const migrated = migratedBackend();
        migrated.setItem('rix-hp', '1');
        const restarted = createStorage(migrated);
        expect(restarted.getItem('rix-hp')).toBe('15');
        expect(restarted.listCharacters()).toEqual([rix, rixTabaxi]);
        expect(restarted.loadSettings()).toEqual({ darkTheme: false, language: 'en' });
    });

    it('findLegacyKeys lists them without deleting anything', () => {
        const migrated = migratedBackend();
        migrated.setItem('unrelated', 'x');
        const before = snapshot(migrated);
        const found = createStorage(migrated).findLegacyKeys();
        expect(found).toEqual(expect.arrayContaining(['characters', 'appSettings', 'activeTab', 'rix-hp', 'rix-tabaxi-hp']));
        expect(found).not.toContain('unrelated');
        expect(found.some(key => key.startsWith('dnd:'))).toBe(false);
        expect(snapshot(migrated)).toBe(before);
    });

    it('deleteLegacyKeys removes only them and leaves the documents intact', () => {
        const migrated = migratedBackend();
        migrated.setItem('unrelated', 'x');
        const store = createStorage(migrated);
        const count = store.findLegacyKeys().length;
        expect(count).toBeGreaterThan(20);
        expect(store.deleteLegacyKeys()).toBe(count);
        expect(store.findLegacyKeys()).toEqual([]);
        expect(store.deleteLegacyKeys()).toBe(0);
        expect([...migrated.map.keys()].sort()).toEqual(['dnd:app', 'dnd:character:rix', 'dnd:character:rix-tabaxi', 'unrelated']);
        const restarted = createStorage(migrated);
        expect(restarted.listCharacters()).toEqual([rix, rixTabaxi]);
        expect(restarted.getItem('rix-hp')).toBe('15');
        expect(restarted.getItem('rix-tabaxi-hp')).toBe('99');
        expect(restarted.loadSettings()).toEqual({ darkTheme: false, language: 'en' });
    });

    it('keys staged for a character that is still being created are not touched', () => {
        const migrated = migratedBackend();
        migrated.setItem('new-hero-hp', '8');
        const store = createStorage(migrated);
        expect(store.findLegacyKeys()).not.toContain('new-hero-hp');
        store.deleteLegacyKeys();
        expect(migrated.getItem('new-hero-hp')).toBe('8');
    });
});

describe('export / import', () => {
    beforeEach(() => {
        store = createStorage(migratedBackend());
    });

    it('returns null for an unknown character', () => {
        expect(store.exportCharacter('nope')).toBeNull();
    });

    it('exports a character with its own data only', () => {
        const payload = store.exportCharacter('rix');
        expect(payload.format).toBe('dnd-character-sheet');
        expect(payload.character).toEqual(rix);
        expect(payload.data.hp).toBe('15');
        expect(payload.data.notes).toBe(legacyData()['rix-notes']);
        expect(Object.keys(payload.data).some(k => k.startsWith('tabaxi'))).toBe(false);
    });

    it('fills in values the app shows by default', () => {
        const payload = store.exportCharacter('rix-tabaxi');
        expect(payload.data['hit-dice']).toBe('5');
        expect(JSON.parse(payload.data.inventory)).toBeTypeOf('object');
    });

    it('round-trips into a fresh storage', () => {
        const payload = store.exportCharacter('rix');
        const result = parseCharacterImport(JSON.stringify(payload));
        expect(result.ok).toBe(true);
        const other = createStorage(fakeBackend());
        expect(other.importCharacter(result.payload)).toEqual([rix]);
        expect(other.getItem('rix-hp')).toBe('15');
        expect(other.exportCharacter('rix').data).toEqual(payload.data);
    });

    it('accepts a file exported before the versioned documents', () => {
        const preMigration = {
            format: 'dnd-character-sheet',
            schemaVersion: 1,
            exportedAt: '2026-01-01T00:00:00.000Z',
            character: rix,
            data: { hp: '11', 'hit-dice': '3', notes: '["old"]' }
        };
        const result = parseCharacterImport(JSON.stringify(preMigration));
        expect(result.ok).toBe(true);
        store.importCharacter(result.payload);
        expect(store.getItem('rix-hp')).toBe('11');
        expect(store.getItem('rix-notes')).toBe('["old"]');
        expect(store.getItem('rix-money')).toBeNull(); // replaced wholesale
    });

    it('import replaces the existing character and leaves others alone', () => {
        const payload = store.exportCharacter('rix');
        payload.character = { ...rix, name: 'Renamed' };
        payload.data = { hp: '1' };
        store.importCharacter(payload);
        expect(store.listCharacters().map(c => c.name)).toEqual(['Renamed', 'Rix Tabaxi']);
        expect(store.getItem('rix-hp')).toBe('1');
        expect(store.getItem('rix-notes')).toBeNull();
        expect(store.getItem('rix-tabaxi-hp')).toBe('99');
    });

    it('import adds a new character to the list', () => {
        const added = { id: 'newbie', name: 'Newbie', level: 1, hpMax: 8 };
        store.importCharacter({ character: added, data: { hp: '8' } });
        expect(store.listCharacters().map(c => c.id)).toEqual(['rix', 'rix-tabaxi', 'newbie']);
        expect(store.getItem('newbie-hp')).toBe('8');
    });
});

describe('parseCharacterImport', () => {
    const valid = { format: 'dnd-character-sheet', schemaVersion: 1, character: rix, data: { hp: '1' } };

    it.each([
        ['not json', '{oops'],
        ['wrong format', JSON.stringify({ ...valid, format: 'other' })],
        ['newer version', JSON.stringify({ ...valid, schemaVersion: 99 })],
        ['version zero', JSON.stringify({ ...valid, schemaVersion: 0 })],
        ['version not a number', JSON.stringify({ ...valid, schemaVersion: '1' })],
        ['no character id', JSON.stringify({ ...valid, character: { name: 'x' } })],
        ['non-string data', JSON.stringify({ ...valid, data: { hp: 1 } })]
    ])('rejects %s', (_, text) => {
        expect(parseCharacterImport(text).ok).toBe(false);
    });

    it('accepts a valid file and migrates an older version to the current one', () => {
        const result = parseCharacterImport(JSON.stringify(valid));
        expect(result.ok).toBe(true);
        expect(result.payload.schemaVersion).toBe(2);
        expect(result.payload.character).toMatchObject({ ...rix, edition: '2014', feats: [], pendingChoices: [] });
        expect(result.payload.data).toEqual({ hp: '1' });
    });

    it('keeps what a version 1 file already holds', () => {
        const old = { ...valid, character: { ...rix, edition: '2024', feats: [{ id: 'tough', name: 'Tough' }] } };
        const { payload } = parseCharacterImport(JSON.stringify(old));
        expect(payload.character.edition).toBe('2024');
        expect(payload.character.feats).toEqual([{ id: 'tough', name: 'Tough' }]);
    });

    it('accepts a file already in the current version unchanged', () => {
        const current = { ...valid, schemaVersion: 2 };
        expect(parseCharacterImport(JSON.stringify(current)).payload).toEqual(current);
    });
});
