// One shared view of a Rules Edition's classes, species, backgrounds and feats, whatever the edition's
// raw catalog looks like (2014: hand-written text plus language-independent structure; 2024: API-shaped
// SRD data). Ids and numbers are language-independent, text is in the requested Locale.
//
// RuleSet   { edition, classes[], species[], backgrounds[], feats[] }
// Class     { id, name, description|null, hitDie, savingThrows[], proficiencies[],
//             skillChoices { choose, from[] }, startingEquipment: Choice[], subclasses [{ id, name }] }
// Species   { id, name, description|null, size 'small'|'medium'|null, speed, darkvision|null,
//             abilityBonus {}, languages[], languageChoices, traits [{ id|null, name, description }],
//             subspecies [{ id, name, abilityBonus {}, traits[] }] }
// Background{ id, name, description|null, skills[], tools[], languages, abilityScores[],
//             feat { id, name, note|null }|null, feature { name, description }|null, startingEquipment: Choice[] }
// Feat      { id, name, description, category, minimumLevel|null, repeatable }
//
// Choice    { choose, from: Option[] } | { choose, category }
// Option    { item, count } | { category, count } | { money: { amount, unit } }
//           | { bundle: Option[] } | { choice: Choice } | { text }
// Tool      { id } for a fixed tool, { anyOf: group } for "one of your choice" (see structure.toolGroups)
//
// A choice with one option is a package the player simply receives (a 2014 background's gear and gold).
// `text` is something the equipment catalog has no item for, shown as a custom item.
// 2014 feats are short summaries and its species traits have no ids; 2024 species carry no ability bonuses or languages.
import { loadCatalog } from './catalog.js';
import { loadStructure } from './structure.js';
import { FEATS as FEATS_2014 } from './2014/feats.js';

const SIZES = { medium: 'medium', small: 'small', 'средний': 'medium', 'маленький': 'small' };
// Currency ids; the Russian 2024 catalog writes the unit in Russian («зм»), so it is normalized here.
const COIN_UNITS = { pp: 'pp', gp: 'gp', ep: 'ep', sp: 'sp', cp: 'cp', 'пм': 'pp', 'зм': 'gp', 'эм': 'ep', 'см': 'sp', 'мм': 'cp' };
const coinUnit = unit => {
    const id = COIN_UNITS[String(unit).toLowerCase()];
    if (!id) throw new Error(`Unknown currency unit: ${unit}`);
    return id;
};
// Feat category ids; the Russian 2024 catalog stores the category as a Russian word.
const FEAT_CATEGORIES = {
    general: 'general', origin: 'origin', 'fighting-style': 'fighting-style', 'epic-boon': 'epic-boon',
    'общая': 'general', 'происхождение': 'origin', 'боевой стиль': 'fighting-style', 'эпический дар': 'epic-boon'
};
const featCategory = type => {
    const id = FEAT_CATEGORIES[type];
    if (!id) throw new Error(`Unknown feat category: ${type}`);
    return id;
};
const stripPrefix = (index, prefix) => index.replace(new RegExp(`^${prefix}-`), '');
// The 2024 proficiency ids of the gaming sets a background lets the player choose from.
const GAMING_SET_PROFICIENCIES = ['dice', 'dragonchess', 'playing-cards', 'three-dragon-ante'];

// ---- equipment choices ----

function equipmentOption2024(option) {
    switch (option.option_type) {
        case 'counted_reference':
            return option.of.url.includes('/equipment-categories/')
                ? { category: option.of.index, count: option.count }
                : { item: option.of.index, count: option.count };
        case 'money': return { money: { amount: option.count, unit: coinUnit(option.unit) } };
        case 'multiple': return { bundle: option.items.map(equipmentOption2024) };
        case 'choice': return { choice: equipmentChoice2024(option.choice) };
        default: throw new Error(`Unknown equipment option type: ${option.option_type}`);
    }
}

function equipmentChoice2024(choice) {
    if (choice.from.option_set_type === 'equipment_category') return { choose: choice.choose, category: choice.from.equipment_category.index };
    return { choose: choice.choose, from: choice.from.options.map(equipmentOption2024) };
}

// ---- 2024 ----

const toolsOf2024 = background => [
    ...background.proficiencies.filter(entry => entry.index.startsWith('tool-')).map(entry => ({ id: stripPrefix(entry.index, 'tool') })),
    // The only choices are "one kind of gaming set".
    ...background.proficiency_choices.map(choice => {
        const ids = choice.from.options.map(option => option.item?.index.replace(/^tool-/, ''));
        if (!ids.every(id => GAMING_SET_PROFICIENCIES.includes(id))) throw new Error(`Unknown tool choice in background ${background.index}`);
        return { anyOf: 'gaming-set' };
    })
];

function buildRuleSet2024(rules) {
    const traitsById = Object.fromEntries(rules.traits.map(trait => [trait.index, trait]));
    return {
        edition: '2024',
        classes: rules.classes.map(cls => {
            const skillChoice = cls.proficiency_choices.find(choice => choice.from.options.every(option => option.item?.index.startsWith('skill-')));
            return {
                id: cls.index,
                name: cls.name,
                description: null,
                hitDie: cls.hit_die,
                savingThrows: cls.saving_throws.map(ability => ability.index),
                proficiencies: cls.proficiencies.map(entry => entry.index).filter(index => !index.startsWith('saving-throw-')),
                skillChoices: { choose: skillChoice.choose, from: skillChoice.from.options.map(option => stripPrefix(option.item.index, 'skill')) },
                startingEquipment: cls.starting_equipment_options.map(equipmentChoice2024),
                subclasses: cls.subclasses.map(subclass => ({ id: subclass.index, name: subclass.name }))
            };
        }),
        species: rules.species.map(entry => {
            const traits = entry.traits.map(ref => traitsById[ref.index]).filter(Boolean);
            const darkvision = entry.traits.map(ref => /^darkvision-(\d+)$/.exec(ref.index)).find(Boolean);
            return {
                id: entry.index,
                name: entry.name,
                description: null,
                size: SIZES[String(entry.size).toLowerCase()] || null,
                speed: entry.speed,
                darkvision: darkvision ? Number(darkvision[1]) : null,
                abilityBonus: {},
                languages: [],
                languageChoices: 0,
                traits: traits.map(trait => ({ id: trait.index, name: trait.name, description: trait.description })),
                subspecies: (entry.subspecies || []).map(sub => ({ id: sub.index, name: sub.name, abilityBonus: {}, traits: [] }))
            };
        }),
        backgrounds: rules.backgrounds.map(background => ({
            id: background.index,
            name: background.name,
            description: null,
            skills: background.proficiencies.filter(entry => entry.index.startsWith('skill-')).map(entry => stripPrefix(entry.index, 'skill')),
            tools: toolsOf2024(background),
            languages: 0,
            abilityScores: background.ability_scores.map(ability => ability.index),
            feat: background.feat ? { id: background.feat.index, name: background.feat.name, note: background.feat.note || null } : null,
            feature: null,
            startingEquipment: background.equipment_options.map(equipmentChoice2024)
        })),
        feats: rules.feats.map(feat => ({
            id: feat.index,
            name: feat.name,
            description: feat.description,
            category: featCategory(feat.type),
            minimumLevel: feat.prerequisites?.minimum_level ?? null,
            repeatable: Boolean(feat.repeatable)
        }))
    };
}

// ---- 2014 ----

// A 2014 structure entry (or choice) in the shared Option grammar.
const itemOption = id => ({ item: id, count: 1 });

// The class structure's choices are already in the shared grammar; the items every member of the class
// starts with become a package with one option.
function startingEquipment2014(structure) {
    const fixed = structure.startingEquipment.map(entry => ({ item: entry.item, count: entry.count }));
    return fixed.length
        ? [{ choose: 1, from: [{ bundle: fixed }] }, ...structure.startingEquipmentChoices]
        : structure.startingEquipmentChoices;
}

function backgroundEquipment2014(structure, lines) {
    const options = structure.equipment.map((entry, i) => {
        if (entry === null) return { text: lines[i] };
        if (entry.choice) return { choice: { choose: 1, from: entry.choice.map(itemOption) } };
        return { item: entry.item, count: entry.count || 1 };
    });
    options.push({ money: { amount: structure.gold, unit: 'gp' } });
    return [{ choose: 1, from: [{ bundle: options }] }];
}

function buildRuleSet2014(catalog, structure, feats = []) {
    return {
        edition: '2014',
        // The player's custom entries are merged in later (custom-rules.js); the legacy catalogs may already hold them.
        classes: Object.entries(catalog.classes).filter(([, data]) => !data.custom).map(([id, data]) => {
            const entry = structure.classes[id];
            return {
                id,
                name: data.name,
                description: data.description,
                hitDie: entry.hitDie,
                savingThrows: entry.savingThrows,
                proficiencies: entry.proficiencies,
                skillChoices: entry.skillChoices,
                startingEquipment: startingEquipment2014(entry),
                subclasses: []
            };
        }),
        species: Object.entries(catalog.races).filter(([, data]) => !data.custom).map(([id, data]) => {
            const entry = structure.races[id];
            return {
                id,
                name: data.name,
                description: data.description,
                size: entry.size,
                speed: entry.speed,
                darkvision: entry.darkvision ?? null,
                abilityBonus: data.abilityBonus,
                languages: entry.languages,
                languageChoices: entry.languageChoices || 0,
                traits: data.features.map(feature => ({ id: null, name: feature.name, description: feature.description })),
                subspecies: Object.entries(data.subraces || {}).map(([subId, sub]) => ({
                    id: subId,
                    name: sub.name,
                    abilityBonus: sub.abilityBonus || {},
                    traits: (sub.features || []).map(feature => ({ id: null, name: feature.name, description: feature.description }))
                }))
            };
        }),
        backgrounds: Object.entries(catalog.backgrounds).map(([id, data]) => {
            const entry = structure.backgrounds[id];
            return {
                id,
                name: data.name,
                description: data.description,
                skills: entry.skills,
                tools: entry.tools,
                languages: entry.languages,
                abilityScores: [],
                feat: null,
                feature: data.feature ? { name: data.feature.name, description: data.feature.description } : null,
                startingEquipment: backgroundEquipment2014(entry, data.equipment)
            };
        }),
        feats
    };
}

// ---- loading ----

const cache = new Map();

// The shared view of one Rules Edition in one Locale. Resolves once per combination.
function loadRuleSet(edition, locale) {
    const key = `${edition}/${locale}`;
    if (!cache.has(key)) {
        cache.set(key, (async () => {
            const catalog = await loadCatalog(edition, locale);
            if (edition === '2024') return buildRuleSet2024(catalog.rules);
            return buildRuleSet2014(catalog, await loadStructure('2014'), FEATS_2014[locale] || FEATS_2014.ru);
        })());
    }
    return cache.get(key);
}

export { buildRuleSet2014, buildRuleSet2024, loadRuleSet };
