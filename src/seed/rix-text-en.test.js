import { describe, expect, it } from 'vitest';
import { RIX_SEED } from './rix.js';
import { RIX_TEXT_EN } from './rix-text-en.js';

describe('RIX_TEXT_EN', () => {
    it('covers every Russian name and detail in the seed inventory', () => {
        const texts = Object.values(RIX_SEED.inventory).flat().flatMap(item => [item.name, item.detail]);
        expect(texts.filter(text => /[а-яё]/i.test(text || '') && !RIX_TEXT_EN.has(text))).toEqual([]);
    });
});
