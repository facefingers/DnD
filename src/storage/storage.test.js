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

// Legacy keys shaped like the ones the app wrote before the migration.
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

describe('migration from legacy keys', () => {
    let legacy;
    beforeEach(() => {
        legacy = fakeBackend(legacyData());
        store = createStorage(legacy);
    });

    it('makes a character available unchanged', () => {
        expect(store.listCharacters()).toEqual([rix, rixTabaxi]);
        expect(store.loadActiveCharacterId()).toBe('rix-tabaxi');
        const data = legacyData();
        const suffixes = Object.keys(data).filter(k => k.startsWith('rix-') && !k.startsWith('rix-tabaxi-'));
        expect(suffixes.length).toBeGreaterThan(15);
        suffixes.forEach(key => expect(store.getItem(key), key).toBe(data[key]));
        expect(store.getItem('rix-tabaxi-hp')).toBe('99');
        expect(store.getItem('rix-tabaxi-tab-order')).toBeNull();
    });

    it('moves global settings into the app document', () => {
        expect(store.loadSettings()).toEqual({ darkTheme: false, language: 'en' });
        expect(store.getItem('activeTab')).toBe('combat');
        expect(store.getItem('skillsOnlyProficient')).toBe('true');
        expect(doc(legacy, 'dnd:app').migratedAt).toBeTruthy();
    });

    it('keeps every legacy key', () => {
        store.listCharacters();
        Object.entries(legacyData()).forEach(([key, value]) => expect(legacy.getItem(key), key).toBe(value));
    });

    it('running it twice changes nothing', () => {
        store.migrate();
        const after = snapshot(legacy);
        expect(store.migrate()).toBe(false);
        expect(snapshot(legacy)).toBe(after);
        const restarted = createStorage(legacy);
        restarted.listCharacters();
        expect(snapshot(legacy)).toBe(after);
    });

    it('does not read legacy keys again after migration', () => {
        store.listCharacters();
        legacy.setItem('rix-hp', '1');
        const restarted = createStorage(legacy);
        expect(restarted.getItem('rix-hp')).toBe('15');
    });

    it('skips corrupt and unknown values and still starts', () => {
        const broken = fakeBackend({
            ...legacyData(),
            'rix-hp': 'lots',
            'rix-spells': '{not json',
            'rix-inspiration-dm': 'maybe',
            'rix-mystery-key': 'whatever'
        });
        const s = createStorage(broken);
        expect(s.listCharacters()).toEqual([rix, rixTabaxi]);
        expect(s.getItem('rix-hp')).toBeNull();
        expect(s.getItem('rix-spells')).toBeNull();
        expect(s.getItem('rix-inspiration-dm')).toBeNull();
        expect(s.getItem('rix-mystery-key')).toBeNull(); // unknown: not copied
        expect(broken.getItem('rix-mystery-key')).toBe('whatever'); // but left in place
        expect(s.getItem('rix-money')).toBe(legacyData()['rix-money']);
        expect(broken.getItem('rix-hp')).toBe('lots'); // legacy value untouched
    });

    it('a corrupt character list or settings value does not block startup', () => {
        const broken = fakeBackend({ characters: '[[[', appSettings: '{', 'rix-hp': '15' });
        const s = createStorage(broken);
        expect(s.loadCharacters()).toBeNull();
        expect(s.loadSettings()).toBeNull();
        expect(broken.getItem('rix-hp')).toBe('15');
    });

    it('skips list entries without an id', () => {
        const odd = fakeBackend({ characters: JSON.stringify([null, { name: 'x' }, rix]) });
        expect(createStorage(odd).listCharacters()).toEqual([rix]);
    });

    it('a fresh install migrates to an empty app document', () => {
        const fresh = fakeBackend();
        const s = createStorage(fresh);
        expect(s.loadCharacters()).toBeNull();
        expect(doc(fresh, 'dnd:app').characterIds).toEqual([]);
    });
});

describe('recoverFromLegacy', () => {
    let legacy;
    beforeEach(() => {
        legacy = fakeBackend({ ...legacyData(), 'rix-events': JSON.stringify([{ id: 1, name: 'a' }]), 'rix-journal': JSON.stringify([{ id: 10, text: 'x' }]) });
        store = createStorage(legacy);
        store.listCharacters(); // migrate
    });

    it('does nothing when the document already has everything', () => {
        const before = snapshot(legacy);
        expect(store.recoverFromLegacy()).toEqual([
            { id: 'rix', suffix: 'events', added: 0 },
            { id: 'rix', suffix: 'journal', added: 0 }
        ]);
        expect(snapshot(legacy)).toBe(before);
    });

    it('adds entries that were written to legacy keys after the migration', () => {
        legacy.setItem('rix-events', JSON.stringify([{ id: 1, name: 'a' }, { id: 2, name: 'late' }]));
        legacy.setItem('rix-journal', JSON.stringify([{ id: 10, text: 'x' }, { id: 11, text: 'late' }, { id: 12, text: 'later' }]));
        const report = store.recoverFromLegacy();
        expect(report.map(r => r.added)).toEqual([1, 2]);
        expect(JSON.parse(store.getItem('rix-events')).map(e => e.id)).toEqual([1, 2]);
        expect(JSON.parse(store.getItem('rix-journal')).map(e => e.id)).toEqual([10, 11, 12]);
    });

    it('is idempotent and keeps entries added in the new build', () => {
        store.setItem('rix-events', JSON.stringify([{ id: 1, name: 'a' }, { id: 5, name: 'new build' }]));
        legacy.setItem('rix-events', JSON.stringify([{ id: 1, name: 'a' }, { id: 2, name: 'late' }]));
        store.recoverFromLegacy();
        const after = snapshot(legacy);
        store.recoverFromLegacy();
        expect(snapshot(legacy)).toBe(after);
        expect(JSON.parse(store.getItem('rix-events')).map(e => e.id)).toEqual([1, 5, 2]);
    });

    it('fills in a list that is missing from the document', () => {
        store.removeItem('rix-events');
        legacy.setItem('rix-events', JSON.stringify([{ id: 3 }]));
        expect(store.recoverFromLegacy(['events'])).toEqual([{ id: 'rix', suffix: 'events', added: 1 }]);
        expect(JSON.parse(store.getItem('rix-events'))).toEqual([{ id: 3 }]);
    });

    it('skips a corrupt legacy value and leaves the legacy keys alone', () => {
        legacy.setItem('rix-events', '[{oops');
        expect(store.recoverFromLegacy(['events'])).toEqual([{ id: 'rix', suffix: 'events', skipped: 'corrupt' }]);
        expect(JSON.parse(store.getItem('rix-events'))).toEqual([{ id: 1, name: 'a' }]);
        expect(legacy.getItem('rix-events')).toBe('[{oops');
    });

    it('does not mix up characters whose ids share a prefix', () => {
        legacy.setItem('rix-tabaxi-events', JSON.stringify([{ id: 77 }]));
        store.recoverFromLegacy(['events']);
        expect(JSON.parse(store.getItem('rix-events')).map(e => e.id)).toEqual([1]);
        expect(JSON.parse(store.getItem('rix-tabaxi-events')).map(e => e.id)).toEqual([77]);
    });
});

describe('export / import', () => {
    beforeEach(() => {
        store = createStorage(fakeBackend(legacyData()));
    });

    it('returns null for an unknown character', () => {
        expect(store.exportCharacter('nope')).toBeNull();
    });

    it('exports a migrated character with its own data only', () => {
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

    it('accepts a file exported before the migration', () => {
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
