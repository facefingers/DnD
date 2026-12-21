import { describe, expect, it } from 'vitest';
import { armorKind, categoryIcon, damageType, iconHtml, weaponKind } from './icons.js';

describe('weaponKind', () => {
    it('matches Russian and English names, the specific one first', () => {
        expect(weaponKind('Кинжал')).toBe('weapon-dagger');
        expect(weaponKind('Dagger')).toBe('weapon-dagger');
        expect(weaponKind('Короткий меч')).toBe('weapon-sword');
        expect(weaponKind('Greatsword')).toBe('weapon-greatsword');
        expect(weaponKind('Heavy Crossbow')).toBe('weapon-crossbow');
        expect(weaponKind('Longbow')).toBe('weapon-bow');
        expect(weaponKind('Кошачьи когти')).toBe('weapon-unarmed');
    });
    it('is null for an unknown name', () => {
        expect(weaponKind('Веревка с металлическим наболдашником')).toBeNull();
        expect(weaponKind('')).toBeNull();
    });
});

describe('armorKind', () => {
    it('sorts armor into light, medium, heavy and shield', () => {
        expect(armorKind('Кожаная броня')).toBe('armor-light');
        expect(armorKind('Studded Leather')).toBe('armor-light');
        expect(armorKind('Chain Shirt')).toBe('armor-medium');
        expect(armorKind('Plate')).toBe('armor-heavy');
        expect(armorKind('Щит')).toBe('shield');
    });
});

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
