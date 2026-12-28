// Armor and weapon training: what the class gives, until the player edits it. Weapon entries are kept
// in Russian, as the class rules are, because weapons are matched against them.
const ARMOR = ['light', 'medium', 'heavy', 'shields'];
const WEAPON_GROUPS = { simple: 'Простое оружие', martial: 'Воинское оружие' };
const ARMOR_NAMES = { 'Лёгкие доспехи': ['light'], 'Средние доспехи': ['medium'], 'Тяжёлые доспехи': ['heavy'], 'Щиты': ['shields'], 'Все доспехи': ['light', 'medium', 'heavy'] };

const classArmor = rule => [...new Set((rule?.armorProficiency || []).flatMap(name => ARMOR_NAMES[name] || []))];
const classWeapons = rule => [...new Set(Array.isArray(rule?.weaponProficiency) ? rule.weaponProficiency : [])];

const armorTraining = (character, rule) => character.armorTraining ?? classArmor(rule);
const weaponTraining = (character, rule) => character.weaponTraining ?? classWeapons(rule);

// The class lists run in the same order in every locale, so a position translates a name both ways.
function weaponNames(rule, localizedRule) {
    const canonical = rule?.weaponProficiency || [];
    const localized = localizedRule?.weaponProficiency || [];
    const shown = new Map(canonical.map((name, i) => [name, localized[i] || name]));
    const stored = new Map(canonical.map((name, i) => [(localized[i] || name).toLowerCase(), name]));
    return { shown: name => shown.get(name) || name, stored: text => stored.get(text.toLowerCase()) || text };
}

const sameList = (a, b) => a.length === b.length && a.every(entry => b.includes(entry));

// Stores the edit only when it differs from the class, so an untouched Character goes on following it.
function setTraining(character, rule, armor, weapons) {
    if (sameList(armor, classArmor(rule))) delete character.armorTraining;
    else character.armorTraining = armor;
    if (sameList(weapons, classWeapons(rule))) delete character.weaponTraining;
    else character.weaponTraining = weapons;
}

export { ARMOR, WEAPON_GROUPS, armorTraining, setTraining, weaponNames, weaponTraining };
