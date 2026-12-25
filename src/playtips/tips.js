// Which playing tips fit a Character: combat combos and "if → then" cues for class, subclass and race.
// The texts live in the locale files under "playtips.<id>.title" and "playtips.<id>.text".
// [kind, id, the level it starts to matter], by class, subclass or race.
const TIPS = {
    'rogue': [['combo', 'hitAndRun', 2], ['combo', 'ambush', 2], ['if', 'allyNear', 1], ['if', 'enemyLeaves', 1], ['if', 'cornered', 2], ['if', 'bigHit', 5]],
    'arcane-trickster': [['combo', 'fakeCover', 3], ['combo', 'sleepStrike', 3], ['if', 'locked', 3], ['if', 'manyFoes', 3]],
    'tabaxi': [['combo', 'longLeap', 1], ['combo', 'highGround', 1], ['if', 'felineSpent', 1]],
    'barbarian': [['combo', 'rageIn', 1], ['combo', 'finisher', 2], ['if', 'rageFades', 1]],
    'bard': [['combo', 'inspireControl', 1], ['if', 'bardDown', 1]],
    'cleric': [['combo', 'healStrike', 1], ['if', 'holdIt', 1]],
    'druid': [['combo', 'castShift', 2], ['if', 'scoutFirst', 2]],
    'fighter': [['combo', 'surge', 2], ['if', 'wind', 1]],
    'monk': [['combo', 'flurry', 1], ['if', 'slipAway', 2]],
    'paladin': [['combo', 'smiteCrit', 2], ['if', 'touch', 1]],
    'ranger': [['combo', 'markShoot', 2], ['if', 'markMoves', 2]],
    'sorcerer': [['combo', 'quickDouble', 3], ['if', 'saveSlots', 1]],
    'warlock': [['combo', 'hexBlast', 1], ['if', 'restUp', 1]],
    'wizard': [['combo', 'controlHide', 1], ['if', 'noHurry', 1]],
    'half-orc': [['if', 'standing', 1]],
};

// The first Rix sheet was written by hand: his subclass is in its text, not in the record.
const subclassOf = character => character.subclass?.id || character.subclass
    || (character.id === 'rix-tabaxi' ? 'arcane-trickster' : '');

function tipsFor(character) {
    // Each class counts its own levels when there are several.
    const levels = character.classLevels || { [character.class]: character.level || 1 };
    const owners = [
        ...Object.entries(levels),
        [subclassOf(character), levels[character.class] || 1],
        [character.race, character.level || 1],
    ];
    const reached = owners.flatMap(([owner, level]) => (TIPS[owner] || []).filter(([, , from]) => level >= from));
    const ofKind = kind => [...new Set(reached.filter(([k]) => k === kind).map(([, id]) => id))];
    return { combo: ofKind('combo'), if: ofKind('if') };
}

export { TIPS, tipsFor };
