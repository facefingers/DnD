import { describe, expect, it } from 'vitest';
import { evaluateFormula, importLssCharacter, isLss, tiptapText } from './lss-import.js';
import { parseCharacterImport } from '../storage/storage.js';

const classIds = new Set(['cleric', 'rogue', 'wizard']);
const doc = text => ({ value: { data: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text }] }] } } });

const sheet = () => ({
    jsonType: 'character', template: 'default',
    name: { value: 'Тестовая Жрица' },
    info: { charClass: { name: 'Class', value: 'Cleric', id: 'cleric' }, charSubclass: { value: 'Life Domain' }, level: { value: 3 }, background: { value: 'Acolyte', id: 'acolyte' }, race: { value: 'Human', id: 'human' }, playerName: { value: '' }, alignment: { value: '' }, experience: { value: 900 } },
    stats: { str: { score: 13 }, dex: { score: 10 }, con: { score: 14 }, int: { score: 10 }, wis: { score: 16 }, cha: { score: 12 } },
    saves: {},
    skills: { athletics: { isProf: true }, insight: { isProf: 2 }, history: {}, stealth: { isProf: 0 } },
    vitality: { 'hp-current': { value: 20 }, 'hp-max': { value: 24 }, 'hp-max-bonus': { value: 0 }, 'hp-temp': { value: 3 }, 'hp-dice-current': 2, ac: '10+[DEX]', shield: { value: true, mod: '2' } },
    coins: { gp: { value: 15 }, sp: { value: 8 }, ep: { value: 2 }, cp: { value: 0 }, pp: { value: 1 } },
    spells: { 'slots-1': { value: 4, filled: 1 }, 'slots-2': { value: 2, filled: 5 } },
    spellsInfo: { base: { code: 'wis' } },
    weaponsList: [{ id: 'w1', name: { value: 'Булава' }, dmg: { value: '1к6+[STR]' }, dmgType: { value: 'дробящий' } }],
    resources: { r1: { id: 'r1', name: 'Channel Divinity', current: 1, max: 1, isLongRest: true } },
    text: { traits: doc('Свет надежды'), empty: doc('') },
    exhaustion: 1, inspiration: true
});

const details = { bless: { name: 'Благословение', level: 1, castingTime: '1 действие', range: '30 фт', duration: '1 мин', components: ['V', 'S'], material: '', description: ['Текст.'], higherLevel: [] } };
const run = (file, extra = {}) => importLssCharacter(typeof file === 'string' ? file : JSON.stringify(file), { classIds, spellDetails: details, newId: 'char-test', now: 1000, ...extra });

describe('longstoryshort import', () => {
    it('reads the bare character object', () => {
        const result = run(sheet());
        expect(result.ok).toBe(true);
        expect(result.character).toMatchObject({
            id: 'char-test', name: 'Тестовая Жрица', class: 'cleric', race: 'human', background: 'acolyte', level: 3, edition: '2014',
            str: 13, con: 14, wis: 16, hpMax: 24, ac: 12, spellcastingAbility: 'wis',
            subclass: { id: null, name: 'Life Domain' }, money: { platinum: 1, gold: 15, silver: 18, copper: 0 }
        });
        expect(result.character.skillProficiencies).toEqual(['Атлетика', 'Проницательность']);
        expect(result.character.expertiseSkills).toEqual(['Проницательность']);
    });

    it('reads the wrapper export with a JSON string in data, and the edition and SRD spells', () => {
        const wrapper = { jsonType: 'character', version: '2', edition: '2024', spells: { prepared: ['bless', 'not-in-srd'], book: [], granted: [] }, data: JSON.stringify(sheet()) };
        const result = run(wrapper);
        expect(result.character.edition).toBe('2024');
        expect(JSON.parse(result.data.spells).map(s => s.name)).toEqual(['Благословение']);
        expect(result.warnings).toContainEqual({ key: 'unknownSpells', count: 1 });
    });

    it('turns the rest into the stored data the app reads (all strings)', () => {
        const { data } = run(sheet());
        expect(Object.values(data).every(v => typeof v === 'string')).toBe(true);
        expect(data).toMatchObject({ hp: '20', 'hit-dice': '2', 'temp-hp': '3', exhaustion: '1', 'inspiration-player': 'true' });
        expect(JSON.parse(data['custom-slots'])).toEqual({ 1: { total: 4, used: 1 }, 2: { total: 2, used: 2 } });
        expect(JSON.parse(data.inventory).weapon[0]).toMatchObject({ name: 'Булава', detail: '1к6+[STR] дробящий' });
        expect(JSON.parse(data['learned-abilities'])[0]).toMatchObject({ name: 'Channel Divinity', maxUses: 1, currentUses: 1, recharge: 'long' });
        expect(JSON.parse(data.notes).map(n => n.text)).toEqual(['traits: Свет надежды']);
    });

    it('the result passes the app’s own import check', () => {
        const { character, data } = run(sheet());
        const check = parseCharacterImport(JSON.stringify({ format: 'dnd-character-sheet', schemaVersion: 2, character, data }));
        expect(check.ok).toBe(true);
    });

    it('warns about an unknown class instead of guessing, and keeps going', () => {
        const odd = sheet(); odd.info.charClass = { value: 'Artificer', id: 'artificer' };
        const result = run(odd);
        expect(result.ok).toBe(true);
        expect(result.warnings).toContainEqual({ key: 'unknownClass', name: 'Artificer' });
    });

    it('rejects what is not a longstoryshort character', () => {
        expect(run('{oops').error).toBe('notJson');
        expect(run({ format: 'dnd-character-sheet' }).error).toBe('notLss');
        expect(run({ jsonType: 'character', name: { value: 'x' } }).error).toBe('incomplete');
        expect(isLss(JSON.stringify(sheet()))).toBe(true);
        expect(isLss('{"format":"dnd-character-sheet"}')).toBe(false);
    });
});

describe('helpers', () => {
    it('evaluates their formulas', () => {
        expect(evaluateFormula('10+[DEX]', { dex: 16 })).toBe(13);
        expect(evaluateFormula('13 + [DEX] - 1', { dex: 8 })).toBe(11);
        expect(evaluateFormula('[STR]*2', { str: 10 })).toBeNull();
    });
    it('flattens rich text', () => {
        expect(tiptapText({ type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'a' }] }, { type: 'paragraph', content: [{ type: 'text', text: 'b' }] }] })).toBe('a\nb');
    });
});
