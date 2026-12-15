import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { dictionaries } from './i18n.js';

// Static checks that keep the dictionaries and the code that uses them in step.
const root = new URL('../../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const srcFiles = dir => readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === 'locales' ? [] : srcFiles(path);
    return /\.js$/.test(name) && !/\.test\.js$/.test(name) ? [path] : [];
});
const keysIn = (text, pattern) => [...text.matchAll(pattern)].map(match => match[1]);

describe('dictionaries', () => {
    const { ru, en } = dictionaries;

    it('every English key also exists in Russian (Russian is the fallback)', () => {
        expect(Object.keys(en).filter(key => !(key in ru))).toEqual([]);
    });

    it('English and Russian use the same {placeholders}', () => {
        const placeholders = text => [...text.matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort();
        const mismatched = Object.keys(en).filter(key => JSON.stringify(placeholders(en[key])) !== JSON.stringify(placeholders(ru[key])));
        expect(mismatched).toEqual([]);
    });

    it('no key has an empty text', () => {
        expect(Object.entries(ru).filter(([, text]) => !text.trim()).map(([key]) => key)).toEqual([]);
    });
});

describe('keys used by the code', () => {
    it('every literal t("key") in src exists in the Russian dictionary', () => {
        const used = srcFiles(join(root, 'src')).flatMap(file => keysIn(readFileSync(file, 'utf8'), /\bt\(\s*['"`]([\w.-]+)['"`]/g));
        expect([...new Set(used)].filter(key => !(key in dictionaries.ru))).toEqual([]);
    });

    it('every data-i18n key in index.html exists in the Russian dictionary', () => {
        const html = readFileSync(join(root, 'index.html'), 'utf8');
        const used = keysIn(html, /data-i18n(?:-[a-z-]+)?="([\w.-]+)"/g);
        expect([...new Set(used)].filter(key => !(key in dictionaries.ru))).toEqual([]);
    });
});
