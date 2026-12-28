import { describe, expect, it } from 'vitest';
import { armorTraining, setTraining, weaponNames, weaponTraining } from './training.js';

const rule = { armorProficiency: ['Все доспехи', 'Щиты'], weaponProficiency: ['Простое оружие', 'Короткие мечи'] };

describe('armor and weapon training', () => {
    it('follows the class until edited', () => {
        expect(armorTraining({}, rule)).toEqual(['light', 'medium', 'heavy', 'shields']);
        expect(weaponTraining({}, rule)).toEqual(['Простое оружие', 'Короткие мечи']);
    });

    it('stores only what differs from the class', () => {
        const character = {};
        setTraining(character, rule, ['shields', 'light', 'medium', 'heavy'], ['Простое оружие', 'Рапиры']);
        expect(character).toEqual({ weaponTraining: ['Простое оружие', 'Рапиры'] });
        setTraining(character, rule, [], weaponTraining({}, rule));
        expect(character).toEqual({ armorTraining: [] });
    });

    it('translates specific weapons of the class both ways', () => {
        const names = weaponNames(rule, { weaponProficiency: ['Simple weapons', 'Shortswords'] });
        expect(names.shown('Короткие мечи')).toBe('Shortswords');
        expect(names.stored('shortswords')).toBe('Короткие мечи');
        expect(names.stored('Whips')).toBe('Whips');
    });
});
