// Export of a Character as a Long Story Short file (the reverse of import/lss-import.js). Pure: lss-download.js
// reads the sheet and hands everything in. Their public JSON Schema: https://longstoryshort.app/schema/v1/character.json
import { SKILL_NAMES_RU } from '../rules-engine/engine.js';

const ABILITIES = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
const SKILL_ABILITY = {
    acrobatics: 'dex', 'animal-handling': 'wis', arcana: 'int', athletics: 'str', deception: 'cha', history: 'int',
    insight: 'wis', intimidation: 'cha', investigation: 'int', medicine: 'wis', nature: 'int', perception: 'wis',
    performance: 'cha', persuasion: 'cha', religion: 'int', 'sleight-of-hand': 'dex', stealth: 'dex', survival: 'wis'
};
const theirSkill = id => id.replaceAll('-', ' ');

const parse = (text, fallback) => { try { return JSON.parse(text) ?? fallback; } catch (e) { return fallback; } };
const field = (name, value) => ({ name, value });
const textNode = (text, marks) => ({ type: 'text', text, ...(marks ? { marks } : {}) });
const paragraph = (text, marks) => (text ? { type: 'paragraph', content: [textNode(text, marks)] } : { type: 'paragraph' });
const block = content => ({ value: { data: { type: 'doc', content } } });
const lines = text => String(text || '').split('\n').map(line => line.trim()).filter(Boolean);

// [{ title, lines }] as bold titles over their text.
const sections = list => list.flatMap(item => [
    ...(item.title ? [paragraph(item.title, [{ type: 'bold' }])] : []),
    ...item.lines.flatMap(lines).map(line => paragraph(line))
]);

// options: { character, data (stored strings), names { class, race, background, subclass }, skills { [name]: 0|1|2 },
//   saves [ability], proficiency, speed, hitDie, slots { [level]: { total, used } }, weapons [{ name, dice, ability,
//   proficient, damageType }], features, personality, equipment [{ title, lines }], spellSlugs [string],
//   spellLines [string], spellAbility, conditions [string] }
function exportLssCharacter(options) {
    const {
        character, data = {}, names = {}, skills = {}, saves = [], proficiency = 2, speed = 30, hitDie = 8, slots = {},
        weapons = [], features = [], personality = [], equipment = [], spellSlugs = [], spellLines = [], spellAbility, conditions = []
    } = options;
    const money = parse(data.money, character.money || {});
    const notes = parse(data.notes, []).map(note => note.text).filter(Boolean);
    const number = (value, fallback) => { const n = parseInt(value, 10); return Number.isNaN(n) ? fallback : n; };

    const sheet = {
        jsonType: 'character',
        template: 'default',
        name: { value: character.name },
        info: {
            charClass: { name: 'charClass', value: names.class || character.class, id: character.class },
            charSubclass: field('charSubclass', names.subclass || ''),
            level: field('level', character.level),
            background: field('background', names.background || ''),
            playerName: field('playerName', ''),
            race: field('race', names.race || character.race || ''),
            alignment: field('alignment', ''),
            experience: field('experience', '')
        },
        subInfo: {},
        spellsInfo: {
            base: { name: 'base', value: '', ...(spellAbility ? { code: spellAbility } : {}) },
            save: { name: 'save', value: '' },
            mod: { name: 'mod', value: '' }
        },
        spells: Object.fromEntries(Object.entries(slots).filter(([, slot]) => slot.total > 0).map(([level, slot]) => [`slots-${level}`, { value: slot.total, filled: slot.used || 0 }])),
        spellsPact: {},
        proficiency,
        stats: Object.fromEntries(ABILITIES.map(key => [key, { name: key, score: character[key] }])),
        saves: Object.fromEntries(ABILITIES.map(key => [key, { name: key, isProf: saves.includes(key) }])),
        skills: Object.fromEntries(Object.entries(SKILL_NAMES_RU).map(([id, name]) => [theirSkill(id), { name: theirSkill(id), baseStat: SKILL_ABILITY[id], isProf: skills[name] || 0 }])),
        vitality: {
            'hp-current': { value: number(data.hp, character.hpMax) },
            'hp-temp': { value: number(data['temp-hp'], 0) },
            'hp-max': { value: character.hpMax },
            'hp-dice-current': { value: number(data['hit-dice'], character.level) },
            'hit-die': { value: `d${hitDie}` },
            speed: { value: String(speed) },
            ac: { value: String(character.ac) }
        },
        weaponsList: weapons.map((weapon, index) => ({
            id: `weapon-${index + 1}`,
            name: { value: weapon.name },
            dmg: { value: weapon.dice ? `${weapon.dice}+[${weapon.ability.toUpperCase()}]` : '' },
            ...(weapon.damageType ? { dmgType: { value: weapon.damageType } } : {}),
            ability: weapon.ability,
            isProf: weapon.proficient
        })),
        text: {
            traits: block(sections(features)),
            equipment: block(sections(equipment)),
            personality: block(sections(personality)),
            'notes-1': block(sections([...notes.map(text => ({ lines: [text] })), ...(spellLines.length ? [{ title: '✦', lines: spellLines }] : [])]))
        },
        coins: {
            pp: { value: (money.platinum || 0) * 10 + (money.mithril || 0) * 1000 }, gp: { value: money.gold || 0 }, sp: { value: money.silver || 0 },
            cp: { value: money.copper || 0 }, ep: { value: 0 }
        },
        conditions,
        exhaustion: number(data.exhaustion, 0),
        inspiration: data['inspiration-player'] === 'true' || data['inspiration-dm'] === 'true'
    };

    return JSON.stringify({
        jsonType: 'character',
        version: '2',
        edition: character.edition === '2024' ? '2024' : '2014',
        sheetEdition: character.edition === '2024' ? '2024' : '2014',
        spells: { mode: 'cards', prepared: spellSlugs, book: character.class === 'wizard' ? spellSlugs : [] },
        disabledBlocks: { 'info-left': [], 'info-right': [], 'subinfo-left': [], 'subinfo-right': [], 'notes-left': [], 'notes-right': [] },
        data: JSON.stringify(sheet)
    });
}

export { exportLssCharacter };
