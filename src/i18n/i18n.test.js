import { beforeEach, describe, expect, it, vi } from 'vitest';
import { applyLocale, dictionaries, getLocale, normalizeLocale, setLocale, t } from './i18n.js';
import { createStorage } from '../storage/storage.js';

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

beforeEach(() => setLocale(undefined));

describe('locale registry', () => {
    it('starts in Russian', () => {
        expect(getLocale()).toBe('ru');
        expect(t('settings.title')).toBe('Настройки');
    });

    it('switching to English changes keyed strings immediately', () => {
        setLocale('en');
        expect(t('settings.title')).toBe('Settings');
    });

    it('an unknown Locale falls back to Russian', () => {
        expect(normalizeLocale('de')).toBe('ru');
        expect(setLocale('de')).toBe('ru');
    });

    it('a missing English key falls back to Russian', () => {
        dictionaries.ru['test.onlyRussian'] = 'Только по-русски';
        try {
            expect(dictionaries.en['test.onlyRussian']).toBeUndefined();
            setLocale('en');
            expect(t('test.onlyRussian')).toBe('Только по-русски');
        } finally {
            delete dictionaries.ru['test.onlyRussian'];
        }
    });

    it('a key missing everywhere returns the key', () => {
        expect(t('no.such.key')).toBe('no.such.key');
    });
});

describe('applyLocale', () => {
    it('sets the document language and fills keyed elements', () => {
        const title = { dataset: { i18n: 'settings.title' }, textContent: 'x' };
        const close = { dataset: { i18nAriaLabel: 'settings.close' }, attrs: {}, setAttribute(k, v) { this.attrs[k] = v; } };
        const root = {
            querySelectorAll: selector => ({ '[data-i18n]': [title], '[data-i18n-aria-label]': [close] }[selector] || [])
        };
        const fakeDocument = { documentElement: { lang: 'ru' } };
        vi.stubGlobal('document', fakeDocument);

        setLocale('en');
        applyLocale(root);
        expect(fakeDocument.documentElement.lang).toBe('en');
        expect(title.textContent).toBe('Settings');
        expect(close.attrs['aria-label']).toBe('Close');

        setLocale('ru');
        applyLocale(root);
        expect(fakeDocument.documentElement.lang).toBe('ru');
        expect(title.textContent).toBe('Настройки');
        vi.unstubAllGlobals();
    });
});

describe('parameters', () => {
    it('replaces {name} placeholders and leaves unknown ones visible', () => {
        const dict = dictionaries.ru;
        dict['test.greeting'] = 'Привет, {name}! Уровень {level}, {missing}';
        expect(t('test.greeting', { name: 'Рикс', level: 3 })).toBe('Привет, Рикс! Уровень 3, {missing}');
        delete dict['test.greeting'];
    });
});

describe('locale-changed event', () => {
    it('fires once per actual change', () => {
        const events = [];
        const fakeDocument = { documentElement: { lang: 'ru' }, dispatchEvent: e => events.push(e.detail.locale), addEventListener() {} };
        vi.stubGlobal('document', fakeDocument);
        setLocale('en'); setLocale('en'); setLocale('ru');
        expect(events).toEqual(['en', 'ru']);
        vi.unstubAllGlobals();
    });
});

describe('persistence', () => {
    it('the Locale lives in the app document and is restored on start', () => {
        const backend = fakeBackend();
        const first = createStorage(backend);
        first.saveSettings({ language: 'en' });
        const restarted = createStorage(backend);
        expect(restarted.loadSettings().language).toBe('en');
    });

    it('is per player: switching the active Character does not change it', () => {
        const backend = fakeBackend();
        const s = createStorage(backend);
        s.saveSettings({ language: 'en' });
        s.saveCharacters([{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }], 'a');
        s.saveCharacters([{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }], 'b');
        expect(s.loadSettings().language).toBe('en');
    });

    it('a player with no saved settings gets Russian', () => {
        const s = createStorage(fakeBackend());
        expect(s.loadSettings()).toBeNull();
        expect(normalizeLocale(s.loadSettings()?.language)).toBe('ru');
    });
});
