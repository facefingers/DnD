// Hit points gained on a level-up. Pure: the level-up dialog (level-up.js) reads the sheet and calls these.
//
// Rules (same in both Rules Editions): each level after the first adds either the average of the class
// hit die (die / 2 + 1) or a roll of it, plus the Constitution modifier, plus 2 more with the Tough feat;
// a level always adds at least 1 hit point.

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

const rollHitDie = (die, random = Math.random) => 1 + Math.floor(random() * die);

// { gain, breakdown } for one level. `method` is 'average' or 'rolled' (then `roll` is required, 1..die).
function levelUpHp({ die, method, roll, con, tough = false }) {
    if (!parseHitDie(die)) throw new Error(`Unknown hit die: ${die}`);
    let base;
    if (method === 'average') base = averageRoll(die);
    else if (method === 'rolled') {
        if (!Number.isInteger(roll) || roll < 1 || roll > die) throw new Error(`A d${die} roll must be between 1 and ${die}`);
        base = roll;
    } else throw new Error(`Unknown method: ${method}`);
    const conMod = modifier(con);
    const toughBonus = tough ? 2 : 0;
    const total = base + conMod + toughBonus;
    return { gain: Math.max(1, total), breakdown: { base, conMod, toughBonus, raised: total < 1 } };
}

// When a Constitution change moves the modifier, every level already taken gains or loses the difference.
const retroactiveConHp = (oldCon, newCon, level) => (modifier(newCon) - modifier(oldCon)) * level;

export { MAX_LEVEL, averageRoll, hasTough, levelUpHp, modifier, parseHitDie, retroactiveConHp, rollHitDie };
