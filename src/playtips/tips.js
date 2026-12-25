// Which playing tips fit a Character: general ones, then class, subclass and race.
// The texts live in the locale files under "playtips.<id>.title" and "playtips.<id>.text".
const GENERAL = ['turn', 'scene'];

// [id, the level the advice starts to matter]
const CLASS_TIPS = {
    barbarian: [['rage', 1], ['reckless', 2]],
    bard: [['inspiration', 1], ['control', 1]],
    cleric: [['healing', 1], ['concentration', 1]],
    druid: [['concentration', 1], ['wildShape', 2]],
    fighter: [['secondWind', 1], ['actionSurge', 2]],
    monk: [['martial', 1], ['ki', 2]],
    paladin: [['layOnHands', 1], ['smite', 2]],
    ranger: [['ranged', 1], ['mark', 2]],
    rogue: [['sneakAttack', 1], ['expertise', 1], ['cunningAction', 2], ['uncannyDodge', 5]],
    sorcerer: [['fewSpells', 1], ['metamagic', 3]],
    warlock: [['pactSlots', 1], ['cantrip', 1]],
    wizard: [['stayBack', 1], ['rituals', 1], ['concentration', 1]],
};

const SUBCLASS_TIPS = {
    'arcane-trickster': [['mageHand', 3], ['trickSpells', 3]],
};

const RACE_TIPS = {
    tabaxi: ['feline', 'climb'],
    halfling: ['lucky'],
    'half-orc': ['endurance'],
    elf: ['darkvision'],
    dwarf: ['darkvision'],
};

// The first Rix sheet was written by hand: his subclass is in its text, not in the record.
const subclassOf = character => character.subclass?.id || character.subclass
    || (character.id === 'rix-tabaxi' ? 'arcane-trickster' : '');

function tipsFor(character) {
    // Each class counts its own levels when there are several.
    const levels = character.classLevels || { [character.class]: character.level || 1 };
    const reached = (list, level) => (list || []).filter(([, from]) => level >= from).map(([id]) => id);
    const fromClasses = Object.entries(levels).flatMap(([id, level]) => reached(CLASS_TIPS[id], level));
    return [...new Set([
        ...fromClasses,
        ...reached(SUBCLASS_TIPS[subclassOf(character)], levels[character.class] || 1),
        ...(RACE_TIPS[character.race] || []),
        ...GENERAL,
    ])];
}

export { CLASS_TIPS, RACE_TIPS, SUBCLASS_TIPS, GENERAL, tipsFor };
