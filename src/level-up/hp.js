// Hit points gained on a level-up. Pure: the level-up dialog (level-up.js) reads the sheet and calls these.
//
// Rules (same in both Rules Editions): each level after the first adds either the average of the class
// hit die (die / 2 + 1) or a roll of it, plus the Constitution modifier, plus 2 more with the Tough feat;
// a level always adds at least 1 hit point. Some species and subclasses add a fixed amount per level too
// (Hill Dwarf, 2024 Dwarven Toughness, Draconic Bloodline); that is `extra` below.

const MAX_LEVEL = 20;

const modifier = score => Math.floor((score - 10) / 2);

// "d8", 8 or "8" -> 8; null when it is not a die.
function parseHitDie(value) {
    const die = parseInt(String(value ?? '').replace(/\D/g, ''), 10);
    return Number.isInteger(die) && die >= 2 ? die : null;
}

// The fixed value the rules offer instead of a roll: d6 -> 4, d8 -> 5, d10 -> 6, d12 -> 7.
const averageRoll = die => die / 2 + 1;

// Tough adds 2 hit points per level. It lives on the Character as the 2024 origin feat or as a taken feat.
function hasTough(character) {
    return character?.originFeat === 'tough' || (character?.feats || []).some(feat => (feat?.id ?? feat) === 'tough');
}

// +1 hit point per level from the species: Hill Dwarf (2014) and Dwarven Toughness (2024 Dwarf).
function speciesHpPerLevel({ edition, race, subrace } = {}) {
    if (race !== 'dwarf') return 0;
    return edition === '2024' || subrace === 'hill-dwarf' ? 1 : 0;
}

// +1 hit point per Sorcerer level from the Draconic subclass (Draconic Bloodline 2014, Draconic Sorcery 2024).
const DRACONIC_SUBCLASSES = ['draconic', 'draconic-sorcery'];
// The level-up choice stores a subclass as { id, name }; older data holds the id alone.
const isDraconic = subclass => DRACONIC_SUBCLASSES.includes(subclass?.id ?? subclass);
function subclassOf(character, classId) {
    return classId === character?.class ? character.subclass : character?.subclasses?.[classId];
}
function subclassHpPerLevel(character, classId) {
    return classId === 'sorcerer' && isDraconic(subclassOf(character, classId)) ? 1 : 0;
}

// Hit points per level a typed feat adds (the player enters the number when taking it; Tough has its own rule above).
const featHpPerLevel = character => (character?.feats || []).reduce((sum, feat) => sum + (Number.isInteger(feat?.hpPerLevel) && feat.hpPerLevel > 0 ? feat.hpPerLevel : 0), 0);

// The fixed per-level bonus, other than Tough, for a level gained in `classId`.
const extraHpPerLevel = (character, classId = character?.class) => speciesHpPerLevel(character) + subclassHpPerLevel(character, classId) + featHpPerLevel(character);

const rollHitDie = (die, random = Math.random) => 1 + Math.floor(random() * die);

// { gain, breakdown } for one level. `method` is 'average' or 'rolled' (then `roll` is required, 1..die).
function levelUpHp({ die, method, roll, con, tough = false, extra = 0 }) {
    if (!parseHitDie(die)) throw new Error(`Unknown hit die: ${die}`);
    let base;
    if (method === 'average') base = averageRoll(die);
    else if (method === 'rolled') {
        if (!Number.isInteger(roll) || roll < 1 || roll > die) throw new Error(`A d${die} roll must be between 1 and ${die}`);
        base = roll;
    } else throw new Error(`Unknown method: ${method}`);
    const conMod = modifier(con);
    const toughBonus = tough ? 2 : 0;
    const total = base + conMod + toughBonus + extra;
    return { gain: Math.max(1, total), breakdown: { base, conMod, toughBonus, extra, raised: total < 1 } };
}

// When a Constitution change moves the modifier, every level already taken gains or loses the difference.
const retroactiveConHp = (oldCon, newCon, level) => (modifier(newCon) - modifier(oldCon)) * level;

export { DRACONIC_SUBCLASSES, MAX_LEVEL, averageRoll, extraHpPerLevel, featHpPerLevel, hasTough, isDraconic, levelUpHp, modifier, parseHitDie, retroactiveConHp, rollHitDie, speciesHpPerLevel, subclassHpPerLevel };
