// Multiclassing (issue #51): which classes a Character has, whether it may take another, and how the spell
// slots of several casting classes combine. Pure.
//
// A multiclassed Character keeps `class` (the first class), `level` (the total level) and adds
// `classLevels`: { classId: level }. A single-class Character has no `classLevels`.

// Multiclass prerequisites of the SRD classes (the same in both editions): every listed ability needs 13+,
// or for `any` one of them.
const MULTICLASS_PREREQ = {
    barbarian: { all: ['str'] }, bard: { all: ['cha'] }, cleric: { all: ['wis'] }, druid: { all: ['wis'] },
    fighter: { any: ['str', 'dex'] }, monk: { all: ['dex', 'wis'] }, paladin: { all: ['str', 'cha'] },
    ranger: { all: ['dex', 'wis'] }, rogue: { all: ['dex'] }, sorcerer: { all: ['cha'] },
    warlock: { all: ['cha'] }, wizard: { all: ['int'] }
};
const MULTICLASS_MINIMUM = 13;

const FULL_CASTERS = ['bard', 'cleric', 'druid', 'sorcerer', 'wizard'];
const HALF_CASTERS = ['paladin', 'ranger'];

// Spell slots of a multiclass spellcaster by combined caster level (index 0 = level 1), as in the rules.
const MULTICLASS_SLOTS = [
    [2], [3], [4, 2], [4, 3], [4, 3, 2], [4, 3, 3], [4, 3, 3, 1], [4, 3, 3, 2], [4, 3, 3, 3, 1], [4, 3, 3, 3, 2],
    [4, 3, 3, 3, 2, 1], [4, 3, 3, 3, 2, 1], [4, 3, 3, 3, 2, 1, 1], [4, 3, 3, 3, 2, 1, 1], [4, 3, 3, 3, 2, 1, 1, 1],
    [4, 3, 3, 3, 2, 1, 1, 1], [4, 3, 3, 3, 2, 1, 1, 1, 1], [4, 3, 3, 3, 3, 1, 1, 1, 1], [4, 3, 3, 3, 3, 2, 1, 1, 1], [4, 3, 3, 3, 3, 2, 2, 1, 1]
].map(row => [...row, ...Array(9 - row.length).fill(0)]);

// { classId: level } for any Character.
function classLevels(character) {
    if (character.classLevels && Object.keys(character.classLevels).length) return { ...character.classLevels };
    return character.class ? { [character.class]: character.level } : {};
}

// "3к8 + 1к10": the hit dice of every class, equal dice counted together. `die` is the letter of the Locale.
function hitDicePool(character, classRules, die) {
    const counts = new Map();
    for (const [classId, level] of Object.entries(classLevels(character))) {
        const sides = parseInt(String(classRules[classId]?.hitDie || '').replace(/\D/g, ''), 10) || 8;
        counts.set(sides, (counts.get(sides) || 0) + level);
    }
    return [...counts].map(([sides, count]) => `${count}${die}${sides}`).join(' + ');
}

const isMulticlassed = character => Object.keys(classLevels(character)).length > 1;

// Can the Character take a level in `targetClass`? Needs the prerequisite in every class it has and in the target
// (only when it would be a new class). Returns { ok, missing: [{ classId, ability }] }; the player may override.
function multiclassCheck(character, targetClass) {
    const levels = classLevels(character);
    if (levels[targetClass]) return { ok: true, missing: [] };
    const missing = [];
    for (const classId of [...Object.keys(levels), targetClass]) {
        const rule = MULTICLASS_PREREQ[classId];
        if (!rule) continue;
        if (rule.all) rule.all.filter(ability => !(character[ability] >= MULTICLASS_MINIMUM)).forEach(ability => missing.push({ classId, ability }));
        else if (!rule.any.some(ability => character[ability] >= MULTICLASS_MINIMUM)) missing.push({ classId, ability: rule.any.join('/') });
    }
    return { ok: missing.length === 0, missing };
}

// Combined caster level: full casters count fully, paladin and ranger half (rounded down in 2014, up in 2024).
function casterLevel(edition, levels) {
    let total = 0;
    for (const [classId, level] of Object.entries(levels)) {
        if (FULL_CASTERS.includes(classId)) total += level;
        else if (HALF_CASTERS.includes(classId)) total += edition === '2024' ? Math.ceil(level / 2) : Math.floor(level / 2);
    }
    return total;
}

// Spell slots [9] for a set of class levels. One casting class uses its own table; several combine as the
// multiclass table says. Warlock pact slots are added on top (a simplification: they are one pool here).
function combinedSlots(edition, levels, progression) {
    const slots = Array(9).fill(0);
    const rowSlots = (classId, level) => progression[classId]?.find(row => row.level === level)?.spellcasting?.slots || Array(9).fill(0);
    const casters = Object.keys(levels).filter(id => id !== 'warlock' && (FULL_CASTERS.includes(id) || HALF_CASTERS.includes(id)));
    if (casters.length === 1) rowSlots(casters[0], levels[casters[0]]).forEach((n, i) => { slots[i] += n; });
    else if (casters.length > 1) {
        const level = casterLevel(edition, levels);
        if (level > 0) MULTICLASS_SLOTS[Math.min(level, 20) - 1].forEach((n, i) => { slots[i] += n; });
    }
    if (levels.warlock) rowSlots('warlock', levels.warlock).forEach((n, i) => { slots[i] += n; });
    return slots;
}

const proficiencyBonusFor = level => Math.ceil(level / 4) + 1;

// A class preview (class level) adjusted for multiclassing: the proficiency bonus follows the total level and
// the slots follow the combined table. `levels` are the class levels after the level-up.
function multiclassPreview(preview, { edition, levelsBefore, levelsAfter, progression }) {
    const totalBefore = Object.values(levelsBefore).reduce((a, b) => a + b, 0);
    const from = combinedSlots(edition, levelsBefore, progression);
    const to = combinedSlots(edition, levelsAfter, progression);
    return {
        ...preview,
        profBonus: { from: proficiencyBonusFor(totalBefore), to: proficiencyBonusFor(totalBefore + 1), changed: proficiencyBonusFor(totalBefore) !== proficiencyBonusFor(totalBefore + 1) },
        slots: { from, to, changed: from.some((n, i) => n !== to[i]) }
    };
}

// Combined slots as the sheet stores them: { [spell level]: { total, used } }, keeping `used`, capped.
function storedSlots(slots, existing = {}) {
    const result = {};
    slots.forEach((total, index) => { if (total > 0) result[index + 1] = { total, used: Math.min(existing[index + 1]?.used || 0, total) }; });
    return result;
}

export { FULL_CASTERS, HALF_CASTERS, MULTICLASS_MINIMUM, MULTICLASS_PREREQ, MULTICLASS_SLOTS, casterLevel, classLevels, hitDicePool, combinedSlots, isMulticlassed, multiclassCheck, multiclassPreview, proficiencyBonusFor, storedSlots };
