import { describe, expect, it } from 'vitest';
import { abilitySource } from './ability-source.js';

describe('abilitySource', () => {
    it('reads the creator and level-up wording in either Locale', () => {
        expect(abilitySource('Гном (расовая черта)')).toEqual({ kind: 'race', name: 'Гном' });
        expect(abilitySource('Класс Друид, уровень 2')).toEqual({ kind: 'class', name: 'Друид' });
        expect(abilitySource('Плут 1', ['Плут'])).toEqual({ kind: 'class', name: 'Плут' });
        expect(abilitySource('Табакси (расовая)')).toEqual({ kind: 'race', name: 'Табакси' });
    });

    it('leaves what was learned in play ungrouped', () => {
        expect(abilitySource('Веревка с металлическим наболдашником')).toBeNull();
        expect(abilitySource('Свиток 2', ['Плут'])).toBeNull();
    });
});
