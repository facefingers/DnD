// The choices a level-up can owe: ability score improvement or feat, epic boon, subclass and spells.
// Pure rules, used by the choices dialog (choices-dialog.js). Rules the data cannot state exactly (the player's own
// feats; Mystic Arcanum) are never hard blocks: the dialog always keeps a manual override.
import { FEATS, XGE_FEATS } from '../data/catalog/2014/feats.js';

const ABILITIES = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
const ABILITY_CAP = 20;
const modifier = score => Math.floor((score - 10) / 2);

// ---- ability score improvement ----

// `increases` is { [ability]: points }: +2 to one ability or +1 to two. Returns the new scores.
// A result above 20 throws unless `allowOver` (homebrew).
function applyAbilityImprovement(scores, increases, { allowOver = false } = {}) {
    const entries = Object.entries(increases).filter(([, points]) => points > 0);
    const total = entries.reduce((sum, [, points]) => sum + points, 0);
    const legal = (entries.length === 1 && entries[0][1] === 2) || (entries.length === 2 && entries.every(([, points]) => points === 1));
    if (total !== 2 || !legal) throw new Error('An improvement is +2 to one ability or +1 to two');
    const result = { ...scores };
    for (const [ability, points] of entries) {
        if (!ABILITIES.includes(ability)) throw new Error(`Unknown ability: ${ability}`);
        result[ability] += points;
        if (result[ability] > ABILITY_CAP && !allowOver) throw new Error(`${ability} cannot go above ${ABILITY_CAP}`);
    }
    return result;
}

// Abilities that can still take `points` without passing the cap.
const abilitiesWithRoom = (scores, points) => ABILITIES.filter(ability => scores[ability] + points <= ABILITY_CAP);

// ---- feats ----

// Feats a Character can take at an ASI (category 'general') or an epic boon (category 'epic-boon').
// Non-repeatable feats already taken are left out. 2014 feat summaries: data/catalog/2014/feats.js.
function eligibleFeats(ruleSet, { category, level, taken = [] }) {
    const takenIds = new Set(taken.map(feat => feat?.id ?? feat));
    return ruleSet.feats.filter(feat => feat.category === category
        && (feat.minimumLevel ?? 0) <= level
        && (feat.repeatable || !takenIds.has(feat.id)));
}

// Tough is retroactive: +2 hit points for every level the Character already has.
const featHitPoints = (featId, level) => featId === 'tough' ? 2 * level : 0;

// A feat the player typed can carry two numbers: +1 to one ability and extra hit points per level (both optional).
// Returns the new scores (an ability already at the cap stays where it is) or the same scores when no ability was chosen.
function applyFeatAbility(scores, ability) {
    if (!ability) return scores;
    if (!ABILITIES.includes(ability)) throw new Error(`Unknown ability: ${ability}`);
    return { ...scores, [ability]: Math.min(ABILITY_CAP, scores[ability] + 1) };
}

// ---- subclass ----

// Subclasses of a class from CLASS_FEATURES[classId] ({ subclasses: [{ index, name, summary, description }] }).
const subclassOptions = classFeatures => classFeatures?.subclasses || [];

// ---- spells ----

const SPELLCASTING_ABILITY = { bard: 'cha', cleric: 'wis', druid: 'wis', paladin: 'cha', ranger: 'wis', sorcerer: 'cha', warlock: 'cha', wizard: 'int' };
const KNOWN_2014 = new Set(['bard', 'ranger', 'sorcerer', 'warlock']);

const maxSpellLevel = slots => slots.reduce((max, count, index) => (count > 0 ? index + 1 : max), 0);

// How many spells a caster may have at `level`, from the class progression row and the rules of the edition.
//   kind 'known'     the class learns a fixed number (2014 bard, ranger, sorcerer, warlock)
//   kind 'prepared'  the class prepares from its whole list (2014 cleric, druid, paladin; every 2024 class but the wizard)
//   kind 'spellbook' the wizard copies spells into a book: 6 at level 1, +2 per level; `preparedMax` is the daily list
// `max` is the number of non-cantrip spells; null when the class does not cast at this level.
function spellRules({ edition, classId, level, abilityScores, row }) {
    const sc = row?.spellcasting;
    if (!sc || (sc.cantrips === 0 && maxSpellLevel(sc.slots) === 0)) return null;
    const mod = abilityScores ? modifier(abilityScores[SPELLCASTING_ABILITY[classId]]) : 0;
    const rules = { cantrips: sc.cantrips, maxSpellLevel: maxSpellLevel(sc.slots), ability: SPELLCASTING_ABILITY[classId] };
    if (classId === 'wizard') return { ...rules, kind: 'spellbook', max: 6 + 2 * (level - 1), preparedMax: edition === '2024' ? sc.prepared : Math.max(1, mod + level) };
    if (edition === '2014') {
        if (KNOWN_2014.has(classId)) return { ...rules, kind: 'known', max: sc.known };
        const prepared = classId === 'paladin' ? Math.max(1, mod + Math.floor(level / 2)) : Math.max(1, mod + level);
        return { ...rules, kind: 'prepared', max: prepared };
    }
    return { ...rules, kind: 'prepared', max: sc.prepared };
}

// The spell picker's state: counters and only the legal spells. `classSpells` is the class list
// [{ index, name, level }]; `chosen` is the spells the Character already has [{ name, level }].
// A cantrip is offered while cantrips are below the limit; a leveled spell while the count is below
// the limit and its level is within reach. Nothing is blocked beyond what is offered: a manual entry is
// always possible in the dialog.
function spellChoiceState({ rules, classSpells, chosen }) {
    if (!rules) return null;
    const have = { cantrips: chosen.filter(spell => spell.level === 0).length, spells: chosen.filter(spell => spell.level > 0).length };
    const names = new Set(chosen.map(spell => spell.name.toLocaleLowerCase()));
    const offered = classSpells.filter(spell => !names.has(spell.name.toLocaleLowerCase())
        && (spell.level === 0 ? have.cantrips < rules.cantrips : spell.level <= rules.maxSpellLevel && have.spells < rules.max));
    return {
        kind: rules.kind,
        cantrips: { have: have.cantrips, max: rules.cantrips },
        spells: { have: have.spells, max: rules.max },
        maxSpellLevel: rules.maxSpellLevel,
        offered
    };
}

// ---- source books (2014) ----

const FEAT_SOURCES = ['phb', 'xge'];
const XGE = new Set(XGE_FEATS);
// Feats outside the two books (the player's own rules) have no source and are always offered.
const featSource = (catalogIds, featId) => XGE.has(featId) ? 'xge' : catalogIds.has(featId) ? 'phb' : null;
const PHB = new Set(FEATS.en.map(feat => feat.id).filter(id => !XGE.has(id)));
const fromSources = (feats, sources) => feats.filter(feat => {
    const source = featSource(PHB, feat.id);
    return !source || sources.includes(source);
});

// ---- racial feats ----

// Who each Xanathar feat is for: a race, or 'race/subrace'.
const FEAT_RACES = {
    'bountiful-luck': ['halfling'], 'second-chance': ['halfling'], prodigy: ['half-elf', 'half-orc', 'human'],
    'drow-high-magic': ['elf/drow'], 'dwarven-fortitude': ['dwarf'], 'dragon-fear': ['dragonborn'], 'dragon-hide': ['dragonborn'],
    'infernal-constitution': ['tiefling'], 'fade-away': ['gnome'], 'wood-elf-magic': ['elf/wood-elf'],
    'squat-nimbleness': ['dwarf', 'halfling', 'gnome'], 'orcish-fury': ['half-orc'], 'flames-of-phlegethos': ['tiefling'],
    'fey-teleportation': ['elf/high-elf'], 'elven-accuracy': ['elf', 'half-elf']
};
// A warning only: the player can still take the feat (a homebrew race may count as one of these).
const featFitsRace = (featId, race, subrace) => !FEAT_RACES[featId]
    || FEAT_RACES[featId].includes(race) || FEAT_RACES[featId].includes(`${race}/${subrace}`);

// ---- what else a 2014 feat asks of the Character ----

// Ability 13 or higher: any one of the listed ones.
const FEAT_MINIMUMS = {
    'defensive-duelist': ['dex'], grappler: ['str'], 'inspiring-leader': ['cha'], 'ritual-caster': ['int', 'wis'], skulker: ['dex']
};
const FEAT_ARMOR = { 'heavily-armored': 'medium', 'heavy-armor-master': 'heavy', 'medium-armor-master': 'medium', 'moderately-armored': 'light' };
const FEAT_SPELLS = new Set(['elemental-adept', 'spell-sniper', 'war-caster']);

const CLASS_ARMOR = {
    barbarian: ['light', 'medium'], bard: ['light'], cleric: ['light', 'medium'], druid: ['light', 'medium'],
    fighter: ['light', 'medium', 'heavy'], monk: [], paladin: ['light', 'medium', 'heavy'], ranger: ['light', 'medium'],
    rogue: ['light'], sorcerer: [], warlock: ['light'], wizard: []
};
const ARMOR_FROM_FEATS = { 'lightly-armored': 'light', 'moderately-armored': 'medium', 'heavily-armored': 'heavy' };
const CASTER_CLASSES = ['bard', 'cleric', 'druid', 'paladin', 'ranger', 'sorcerer', 'warlock', 'wizard'];
const CASTER_SUBCLASSES = ['arcane-trickster', 'eldritch-knight'];
const CASTER_RACES = ['elf/high-elf', 'elf/drow', 'gnome/forest-gnome', 'tiefling'];

const classIds = character => [character.class, ...Object.keys(character.subclasses || {}), ...Object.keys(character.classLevels || {})];

// Why the feat does not suit the Character: 'race', 'ability', 'armor', 'spells' or null. A class the app
// does not know (homebrew) is not held against the player. `castsSpells` is the sheet's own knowledge,
// for Characters whose spellcasting is kept by hand.
function featProblem(featId, character, { castsSpells = false } = {}) {
    if (!featFitsRace(featId, character.race, character.subrace)) return 'race';
    if (FEAT_MINIMUMS[featId] && !FEAT_MINIMUMS[featId].some(key => character[key] >= 13)) return 'ability';
    const classes = classIds(character);
    const known = classes.every(id => id in CLASS_ARMOR);
    const armor = FEAT_ARMOR[featId];
    if (armor && known && !classes.some(id => CLASS_ARMOR[id].includes(armor))
        && !(character.race === 'dwarf' && character.subrace === 'mountain-dwarf' && armor !== 'heavy')
        && !(character.feats || []).some(feat => ARMOR_FROM_FEATS[feat?.id] === armor)) return 'armor';
    if (FEAT_SPELLS.has(featId) && known && !castsSpells) {
        const subclasses = [character.subclass, ...Object.values(character.subclasses || {})].map(entry => entry?.id ?? entry);
        const casts = classes.some(id => CASTER_CLASSES.includes(id)) || subclasses.some(id => CASTER_SUBCLASSES.includes(id))
            || CASTER_RACES.includes(character.race) || CASTER_RACES.includes(`${character.race}/${character.subrace}`);
        if (!casts) return 'spells';
    }
    return null;
}

// ---- what a catalog feat changes on the sheet ----

// The abilities a feat can raise by 1 (the player picks when there is more than one).
const FEAT_ABILITIES = {
    2014: {
        actor: ['cha'], athlete: ['str', 'dex'], durable: ['con'], 'heavily-armored': ['str'], 'heavy-armor-master': ['str'],
        'keen-mind': ['int'], 'lightly-armored': ['str', 'dex'], linguist: ['int'], 'moderately-armored': ['str', 'dex'],
        observant: ['int', 'wis'], resilient: ABILITIES, 'tavern-brawler': ['str', 'con'], 'weapon-master': ['str', 'dex'],
        'second-chance': ['dex', 'con', 'cha'], 'dwarven-fortitude': ['con'], 'dragon-fear': ['str', 'con', 'cha'],
        'dragon-hide': ['str', 'con', 'cha'], 'infernal-constitution': ['con'], 'fade-away': ['dex', 'int'],
        'squat-nimbleness': ['str', 'dex'], 'orcish-fury': ['str', 'con'], 'flames-of-phlegethos': ['int', 'cha'],
        'fey-teleportation': ['int', 'cha'], 'elven-accuracy': ['dex', 'int', 'wis', 'cha']
    },
    2024: { grappler: ['str', 'dex'] }
};
const featAbilityChoices = (edition, featId) => FEAT_ABILITIES[edition]?.[featId] || [];

// Bonuses to numbers the sheet works out itself. 2024's Alert adds the proficiency bonus, 2014's adds 5.
function featBonuses(feats, edition, proficiencyBonus) {
    const has = id => (feats || []).some(feat => feat?.id === id);
    return {
        initiative: has('alert') ? (edition === '2024' ? proficiencyBonus : 5) : 0,
        speed: (has('mobile') ? 10 : 0) + (has('squat-nimbleness') ? 5 : 0),
        passivePerception: has('observant') ? 5 : 0,
        // Resilient gives the saving throw of the ability it raised.
        saves: (feats || []).filter(feat => feat?.id === 'resilient' && feat.ability).map(feat => feat.ability)
    };
}

export { featProblem, featFitsRace, FEAT_SOURCES, fromSources, featAbilityChoices, featBonuses, ABILITIES, ABILITY_CAP, SPELLCASTING_ABILITY, abilitiesWithRoom, applyAbilityImprovement, applyFeatAbility, eligibleFeats, featHitPoints, modifier, spellChoiceState, spellRules, subclassOptions };
