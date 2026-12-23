import { describe, expect, it } from 'vitest';
import { findWeapon, weaponNameKey } from './weapon-names.js';
import { EQUIPMENT as EN_2014 } from '../data/catalog/2014/en/equipment.js';
import { EQUIPMENT as EN_2024 } from '../data/catalog/2024/en/equipment.js';
import { EQUIPMENT as RU_2014 } from '../data/catalog/2014/ru/equipment.js';
import { EQUIPMENT as RU_2024 } from '../data/catalog/2024/ru/equipment.js';

describe('findWeapon', () => {
    it('knows every catalog weapon, in either language, with its category', () => {
        for (const [ru, en] of [[RU_2014, EN_2014], [RU_2024, EN_2024]]) {
            const weapons = en.filter(item => item.damage && /simple|martial/.test((item.categories || []).join()));
            for (const item of weapons) {
                const group = /simple/.test(item.categories.join()) ? 'simple' : 'martial';
                const russian = ru.find(other => other.index === item.index).name;
                expect([item.name, findWeapon(item.name)?.group]).toEqual([item.name, group]);
                expect([russian, findWeapon(russian)?.group]).toEqual([russian, group]);
            }
        }
    });

    it('prefers the longer name over a shorter one it starts with', () => {
        expect(findWeapon('Копьё всадника').group).toBe('martial');
        expect(findWeapon('Копьё').group).toBe('simple');
    });

    it('keeps a personal suffix and ignores things that are not weapons', () => {
        expect(findWeapon('Кинжал деда').name).toBe('кинжал');
        expect(findWeapon('Веревка с наболдашником')).toBeNull();
        expect(weaponNameKey('Spear')).toBe('копье');
    });
});
