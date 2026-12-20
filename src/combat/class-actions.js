// Which class actions the Combat tab shows as cards. Pure: takes the class levels ({ rogue: 3 }) and returns ids.
// Today: the Rogue's Cunning Action (Dash, Disengage or Hide as a bonus action) from Rogue level 2, in both Rules Editions.

const CUNNING_ACTION_LEVEL = 2;

function classActionIds(levels = {}) {
    const ids = [];
    if ((levels.rogue || 0) >= CUNNING_ACTION_LEVEL) ids.push('cunning-action');
    return ids;
}

export { CUNNING_ACTION_LEVEL, classActionIds };
