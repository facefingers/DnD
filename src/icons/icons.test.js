import { describe, expect, it } from 'vitest';
import { categoryIcon, damageType, iconHtml, spellDamageType } from './icons.js';

describe('damageType', () => {
    it('reads the damage word from stored text', () => {
        expect(damageType('1к4 колющий')).toBe('damage-piercing');
        expect(damageType('1d6 slashing')).toBe('damage-slashing');
        expect(damageType('1к8 дробящий')).toBe('damage-bludgeoning');
        expect(damageType('1к6')).toBeNull();
    });
});

describe('iconHtml and categoryIcon', () => {
    it('renders a mask span, or nothing', () => {
        expect(iconHtml('heart')).toContain('ui-icon-heart');
        expect(iconHtml(null)).toBe('');
    });
    it('has an icon for the main inventory categories', () => {
        expect(categoryIcon('tool')).toBe('cat-tool');
        expect(categoryIcon('consumable')).toBeNull();
    });
});

describe('spellDamageType', () => {
    it('reads the type from the words around "damage"', () => {
        expect(spellDamageType('A creature takes 3d6 fire damage.')).toBe('damage-fire');
        expect(spellDamageType('Цель получает урон холодом 2к8.')).toBe('damage-cold');
    });
    it('ignores a type word away from any damage', () => {
        expect(spellDamageType('You light a small fire. It sheds light.')).toBeNull();
        expect(spellDamageType('')).toBeNull();
    });
});
