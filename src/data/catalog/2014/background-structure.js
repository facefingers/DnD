// What each 2014 background gives a Character, as ids and numbers only (no text, so it is shared by
// every Locale). The localized names and descriptions stay in <locale>/race-data.js.
//
// Conventions:
// - `skills` are skill ids (the API's `skill-` prefix removed).
// - `tools` entries are { id } for a fixed tool or { anyOf: group } for "one of your choice";
//   groups are listed in TOOL_GROUPS.
// - `equipment` lists the starting items in the same order as the localized `equipment` text,
//   WITHOUT its last line (the belt pouch, which is `gold`). An entry is { item, count? } for an item of
//   the equipment catalog, { choice: [item ids] } when the player picks one, or null for something
//   the catalog has no item for (the localized text is then shown as a custom item).
// - `languages` is how many languages of the player's choice the background grants.
// - `gold` is the coins in the belt pouch, in gp.

const ARTISANS_TOOLS = [
    'alchemists-supplies', 'brewers-supplies', 'calligraphers-supplies', 'carpenters-tools', 'cartographers-tools',
    'cobblers-tools', 'cooks-utensils', 'glassblowers-tools', 'jewelers-tools', 'leatherworkers-tools', 'masons-tools',
    'painters-supplies', 'potters-tools', 'smiths-tools', 'tinkers-tools', 'weavers-tools', 'woodcarvers-tools'
];
const GAMING_SETS = ['dice-set', 'playing-card-set'];

const INSTRUMENTS = ['bagpipes', 'drum', 'dulcimer', 'flute', 'lute', 'lyre', 'horn', 'pan-flute', 'shawm', 'viol'];

export const TOOL_GROUPS = { 'artisans-tools': ARTISANS_TOOLS, 'gaming-set': GAMING_SETS, 'musical-instrument': INSTRUMENTS };

export const BACKGROUND_STRUCTURE = {
    acolyte: {
        skills: ['insight', 'religion'],
        tools: [],
        languages: 2,
        gold: 15,
        equipment: [{ choice: ['amulet', 'emblem', 'reliquary'] }, null, null, { item: 'vestments' }, { item: 'clothes-common' }]
    },
    charlatan: {
        skills: ['deception', 'sleight-of-hand'],
        tools: [{ id: 'disguise-kit' }, { id: 'forgery-kit' }],
        languages: 0,
        gold: 15,
        equipment: [{ item: 'clothes-fine' }, { item: 'disguise-kit' }, null]
    },
    criminal: {
        skills: ['deception', 'stealth'],
        tools: [{ id: 'thieves-tools' }, { anyOf: 'gaming-set' }],
        languages: 0,
        gold: 15,
        equipment: [{ item: 'crowbar' }, { item: 'clothes-common' }]
    },
    'folk-hero': {
        skills: ['survival', 'animal-handling'],
        tools: [{ anyOf: 'artisans-tools' }, { id: 'land-vehicles' }],
        languages: 0,
        gold: 10,
        equipment: [{ choice: ARTISANS_TOOLS }, { item: 'shovel' }, { item: 'pot-iron' }, { item: 'clothes-common' }]
    },
    noble: {
        skills: ['history', 'persuasion'],
        tools: [{ anyOf: 'gaming-set' }],
        languages: 1,
        gold: 25,
        equipment: [{ item: 'clothes-fine' }, { item: 'signet-ring' }, null]
    },
    sage: {
        skills: ['history', 'arcana'],
        tools: [],
        languages: 2,
        gold: 10,
        equipment: [{ item: 'ink-1-ounce-bottle' }, { item: 'ink-pen' }, { item: 'small-knife' }, null, { item: 'clothes-common' }]
    },
    soldier: {
        skills: ['athletics', 'intimidation'],
        tools: [{ anyOf: 'gaming-set' }, { id: 'land-vehicles' }],
        languages: 0,
        gold: 10,
        equipment: [null, null, { choice: GAMING_SETS }, { item: 'clothes-common' }]
    },
    entertainer: {
        skills: ['acrobatics', 'performance'],
        tools: [{ id: 'disguise-kit' }, { anyOf: 'musical-instrument' }],
        languages: 0,
        gold: 15,
        equipment: [{ choice: INSTRUMENTS }, null, { item: 'clothes-costume' }]
    },
    'guild-artisan': {
        skills: ['insight', 'persuasion'],
        tools: [{ anyOf: 'artisans-tools' }],
        languages: 1,
        gold: 15,
        equipment: [{ choice: ARTISANS_TOOLS }, null, { item: 'clothes-travelers' }]
    },
    hermit: {
        skills: ['medicine', 'religion'],
        tools: [{ id: 'herbalism-kit' }],
        languages: 1,
        gold: 5,
        equipment: [{ item: 'case-map-or-scroll' }, { item: 'blanket' }, { item: 'clothes-common' }, { item: 'herbalism-kit' }]
    },
    outlander: {
        skills: ['athletics', 'survival'],
        tools: [{ anyOf: 'musical-instrument' }],
        languages: 1,
        gold: 10,
        equipment: [{ item: 'staff' }, { item: 'hunting-trap' }, null, { item: 'clothes-travelers' }]
    },
    sailor: {
        skills: ['athletics', 'perception'],
        tools: [{ id: 'navigators-tools' }, { id: 'water-vehicles' }],
        languages: 0,
        gold: 10,
        equipment: [{ item: 'club' }, { item: 'rope-silk-50-feet' }, null, { item: 'clothes-common' }]
    },
    urchin: {
        skills: ['sleight-of-hand', 'stealth'],
        tools: [{ id: 'disguise-kit' }, { id: 'thieves-tools' }],
        languages: 0,
        gold: 10,
        equipment: [{ item: 'small-knife' }, null, null, null, { item: 'clothes-common' }]
    }
};
