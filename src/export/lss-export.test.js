import { describe, expect, it } from 'vitest';
import { exportLssCharacter } from './lss-export.js';
import { importLssCharacter } from '../import/lss-import.js';

const character = {
    edition: '2014', name: 'Рикс', race: 'tabaxi', class: 'rogue', level: 4, str: 10, dex: 16, con: 12, int: 12, wis: 13, cha: 15,
    hpMax: 27, ac: 14, money: { platinum: 0, gold: 5, silver: 2, copper: 0 }
};
const file = exportLssCharacter({
    character,
    data: { hp: '20', 'hit-dice': '3', notes: JSON.stringify([{ text: 'заметка' }]) },
    skills: { 'Ловкость рук': 2, 'Уход за животными': 1 },
    saves: ['dex', 'int'],
    slots: { 1: { total: 3, used: 1 } },
    weapons: [{ name: 'Кинжал', dice: '1к4', ability: 'dex', proficient: true, damageType: 'колющий' }],
    features: [{ title: 'Везунчик', lines: ['три очка'] }]
});

describe('Long Story Short export', () => {
    it('writes their wrapper with the sheet as a string', () => {
        const wrapper = JSON.parse(file);
        expect(wrapper).toMatchObject({ jsonType: 'character', version: '2', edition: '2014' });
        const sheet = JSON.parse(wrapper.data);
        expect(sheet.skills['sleight of hand']).toEqual({ name: 'sleight of hand', baseStat: 'dex', isProf: 2 });
        expect(sheet.weaponsList[0].dmg.value).toBe('1к4+[DEX]');
        expect(JSON.stringify(sheet.text.traits)).toContain('Везунчик');
    });

    it('comes back through the importer', () => {
        const result = importLssCharacter(file, { classIds: new Set(['rogue']), newId: 'x', now: 1 });
        expect(result.ok).toBe(true);
        expect(result.character).toMatchObject({ name: 'Рикс', class: 'rogue', level: 4, dex: 16, hpMax: 27, ac: 14 });
        expect(result.character.skillProficiencies.sort()).toEqual(['Ловкость рук', 'Уход за животными'].sort());
        expect(result.character.expertiseSkills).toEqual(['Ловкость рук']);
        expect(result.data.hp).toBe('20');
        expect(JSON.parse(result.data['custom-slots'])).toEqual({ 1: { total: 3, used: 1 } });
    });
});
