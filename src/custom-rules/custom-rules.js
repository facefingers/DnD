// Custom classes, feats and species authored by the player (issue #53). They are stored once for the whole
// app (not per Character) under the app key `customRules` and merged into the rule data:
//   - into the RuleSet (loadRuleSetWithCustom), so the creation engine and the level-up choices see them;
//   - into the legacy creator catalogs (applyToLegacyCatalogs), so the Character Creator lists them.
// The pure functions here take and return plain data; only load/save/loadRuleSetWithCustom touch storage.
import { storage } from '../storage/storage.js';
import { loadRuleSet } from '../data/catalog/ruleset.js';

const CUSTOM_PREFIX = 'custom-';
const ABILITIES = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
const ABILITY_RU = { str: 'Сила', dex: 'Ловкость', con: 'Телосложение', int: 'Интеллект', wis: 'Мудрость', cha: 'Харизма' };
const ABILITY_SHORT_RU = { str: 'СЛ', dex: 'ЛВ', con: 'ТЛ', int: 'ИН', wis: 'МД', cha: 'ХР' };
const SKILLS = ['acrobatics', 'animal-handling', 'arcana', 'athletics', 'deception', 'history', 'insight', 'intimidation', 'investigation', 'medicine', 'nature', 'perception', 'performance', 'persuasion', 'religion', 'sleight-of-hand', 'stealth', 'survival'];
const FEAT_CATEGORIES = ['general', 'origin', 'fighting-style', 'epic-boon'];
const HIT_DICE = [6, 8, 10, 12];
const SIZES = ['small', 'medium'];
const SIZE_RU = { small: 'Маленький', medium: 'Средний' };

const emptyCustomRules = () => ({ classes: [], species: [], feats: [] });
const isCustomId = id => typeof id === 'string' && id.startsWith(CUSTOM_PREFIX);

const clean = value => String(value ?? '').trim();
const lines = text => clean(text).split(/\r?\n/).map(line => line.trim()).filter(Boolean);
const toInt = (value, fallback = null) => { const n = parseInt(value, 10); return Number.isNaN(n) ? fallback : n; };

function requireName(input) {
    const name = clean(input.name);
    if (!name) throw new Error('A name is required');
    return name;
}

// "Name: description" per line; a line without a colon is a trait with only a name.
function parseTraits(text) {
    return lines(text).map(line => {
        const at = line.indexOf(':');
        return at === -1 ? { name: line, description: '' } : { name: line.slice(0, at).trim(), description: line.slice(at + 1).trim() };
    }).filter(trait => trait.name);
}

function normalizeFeat(input) {
    const category = FEAT_CATEGORIES.includes(input.category) ? input.category : 'general';
    return {
        name: requireName(input),
        description: clean(input.description),
        category,
        minimumLevel: toInt(input.minimumLevel),
        repeatable: !!input.repeatable
    };
}

function normalizeSpecies(input) {
    const abilityBonus = {};
    for (const ability of ABILITIES) {
        const bonus = toInt(input.abilityBonus?.[ability], 0);
        if (bonus) abilityBonus[ability] = Math.max(-2, Math.min(3, bonus));
    }
    return {
        name: requireName(input),
        description: clean(input.description),
        size: SIZES.includes(input.size) ? input.size : 'medium',
        speed: Math.max(0, toInt(input.speed, 30)),
        darkvision: toInt(input.darkvision) > 0 ? toInt(input.darkvision) : null,
        abilityBonus,
        languages: clean(input.languages).split(',').map(language => language.trim()).filter(Boolean),
        traits: Array.isArray(input.traits) ? input.traits.filter(trait => clean(trait.name)).map(trait => ({ name: clean(trait.name), description: clean(trait.description) })) : parseTraits(input.traits)
    };
}

function normalizeClass(input) {
    const hitDie = toInt(input.hitDie, 8);
    const savingThrows = [...new Set((input.savingThrows || []).filter(ability => ABILITIES.includes(ability)))].slice(0, 2);
    const from = (input.skillFrom || []).filter(skill => SKILLS.includes(skill));
    return {
        name: requireName(input),
        description: clean(input.description),
        hitDie: HIT_DICE.includes(hitDie) ? hitDie : 8,
        savingThrows,
        skillChoices: { choose: Math.min(Math.max(0, toInt(input.skillChoose, 2)), from.length), from },
        proficiencies: Array.isArray(input.proficiencies) ? input.proficiencies : lines(input.proficiencies),
        subclasses: Array.isArray(input.subclasses) ? input.subclasses : lines(input.subclasses),
        spellcastingAbility: ABILITIES.includes(input.spellcastingAbility) ? input.spellcastingAbility : null
    };
}

const NORMALIZE = { feats: normalizeFeat, species: normalizeSpecies, classes: normalizeClass };
const slug = name => name.toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-+|-+$/g, '').slice(0, 24) || 'x';

// Adds an entry of `kind` ('classes' | 'species' | 'feats'). Returns the new CustomRules (the input is not changed).
function addEntry(custom, kind, input) {
    const entry = NORMALIZE[kind](input);
    const taken = new Set(Object.values(custom).flat().map(existing => existing.id));
    let id; let n = 1;
    do { id = `${CUSTOM_PREFIX}${slug(entry.name)}${n > 1 ? `-${n}` : ''}`; n++; } while (taken.has(id));
    return { ...custom, [kind]: [...custom[kind], { id, ...entry }] };
}

const removeEntry = (custom, kind, id) => ({ ...custom, [kind]: custom[kind].filter(entry => entry.id !== id) });

// ---- RuleSet shape ----

const featOf = feat => ({ id: feat.id, name: feat.name, description: feat.description, category: feat.category, minimumLevel: feat.minimumLevel, repeatable: feat.repeatable, custom: true });
const speciesOf = sp => ({
    id: sp.id, name: sp.name, description: sp.description || null, size: sp.size, speed: sp.speed, darkvision: sp.darkvision,
    abilityBonus: sp.abilityBonus, languages: sp.languages, languageChoices: 0,
    traits: sp.traits.map(trait => ({ id: null, ...trait })), subspecies: [], custom: true
});
const classOf = cls => ({
    id: cls.id, name: cls.name, description: cls.description || null, hitDie: cls.hitDie, savingThrows: cls.savingThrows,
    proficiencies: cls.proficiencies, skillChoices: cls.skillChoices, startingEquipment: [],
    subclasses: cls.subclasses.map(name => ({ id: `${cls.id}-${slug(name)}`, name })), custom: true
});

// The RuleSet with the custom entries added (the input is not changed). Custom ids never clash with SRD ids.
function mergeRuleSet(ruleSet, custom) {
    return {
        ...ruleSet,
        classes: [...ruleSet.classes, ...custom.classes.map(classOf)],
        species: [...ruleSet.species, ...custom.species.map(speciesOf)],
        feats: [...ruleSet.feats, ...custom.feats.map(featOf)]
    };
}

// ---- the legacy shapes the Character Creator and the sheet read ----

const titleSkill = id => id.split('-').map(word => word === 'of' ? word : word[0].toUpperCase() + word.slice(1)).join(' ');

function legacyClass(cls) {
    const first = cls.savingThrows[0];
    return {
        name: cls.name, nameEn: cls.name, hitDie: `d${cls.hitDie}`,
        primaryStat: cls.spellcastingAbility ? ABILITY_RU[cls.spellcastingAbility] : (first ? ABILITY_RU[first] : '—'),
        primaryStatShort: cls.spellcastingAbility ? ABILITY_SHORT_RU[cls.spellcastingAbility] : (first ? ABILITY_SHORT_RU[first] : '—'),
        complexity: 'своя', complexityColor: '#a78bfa', description: cls.description || cls.name,
        savingThrows: cls.savingThrows.map(ability => ABILITY_RU[ability]),
        armorProficiency: [], weaponProficiency: cls.proficiencies,
        skillsCount: cls.skillChoices.choose, hpAtLevel1: cls.hitDie, custom: true
    };
}

function legacyRace(sp) {
    return {
        name: sp.name, description: sp.description || sp.name, abilityBonus: { ...sp.abilityBonus }, speed: sp.speed,
        size: SIZE_RU[sp.size], languages: sp.languages.length ? sp.languages : ['Общий'],
        features: [...(sp.darkvision ? [{ name: 'Тёмное зрение', description: `${sp.darkvision} фт` }] : []), ...sp.traits],
        subraces: null, custom: true
    };
}

// Replaces the custom entries in the legacy catalogs (objects keyed by id), so it can run again after a change.
function applyToLegacyCatalogs({ classData, classRules, races }, custom) {
    for (const target of [classData, classRules, races]) for (const key of Object.keys(target)) if (isCustomId(key)) delete target[key];
    for (const cls of custom.classes) { const legacy = legacyClass(cls); classData[cls.id] = legacy; classRules[cls.id] = legacy; }
    for (const sp of custom.species) races[sp.id] = legacyRace(sp);
}

const customSkillOptions = (custom, classId) => (custom.classes.find(cls => cls.id === classId)?.skillChoices.from || []).map(titleSkill);

// ---- storage ----

function loadCustomRules() {
    try {
        const stored = JSON.parse(storage.getItem('customRules'));
        return { ...emptyCustomRules(), ...(stored && typeof stored === 'object' ? stored : {}) };
    } catch (e) { return emptyCustomRules(); }
}

const saveCustomRules = custom => storage.setItem('customRules', JSON.stringify(custom));

async function loadRuleSetWithCustom(edition, locale) {
    return mergeRuleSet(await loadRuleSet(edition, locale), loadCustomRules());
}

export {
    ABILITIES, CUSTOM_PREFIX, FEAT_CATEGORIES, HIT_DICE, SKILLS,
    addEntry, applyToLegacyCatalogs, customSkillOptions, emptyCustomRules, isCustomId, legacyClass, legacyRace,
    loadCustomRules, loadRuleSetWithCustom, mergeRuleSet, normalizeClass, normalizeFeat, normalizeSpecies,
    parseTraits, removeEntry, saveCustomRules
};
