import { describe, expect, it } from 'vitest';
import { loadChoices } from './choices.js';
import { proficiencyWeapon, weaponProficiency } from '../sheet/weapon-names.js';

describe('proficiency choices', () => {
    it('offers weapons the sheet can match, and the tools', async () => {
        const { weapons, tools } = await loadChoices();
        expect(weapons.length).toBeGreaterThan(30);
        expect(weapons.filter(one => !proficiencyWeapon(one.ru))).toEqual([]);
        expect(tools.map(one => one.ru)).toContain('Воровские инструменты');
        expect(tools.map(one => one.en)).toContain('Herbalism Kit');
    });

    it('counts a single weapon, however it is worded', () => {
        expect(weaponProficiency('Рапира', ['Рапира'])).toBe(true);
        expect(weaponProficiency('Longsword', ['Длинные мечи'])).toBe(true);
        expect(weaponProficiency('Секира', ['Рапира'])).toBe(false);
    });
});
