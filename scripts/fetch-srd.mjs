// Generates the committed English Rules Catalog files from the 5e-database SRD (ADR-0003).
// The build never runs this: the output is committed, so the app works offline.
//
//   node scripts/fetch-srd.mjs            write src/data/catalog/2024/en/* (rules + spells), 2014/en/spells.js and,
//                                         for both editions, en/spell-details.js and en/equipment.js, and
//                                         2014/class-structure.js (ids and numbers, no text)
//   node scripts/fetch-srd.mjs --check    regenerate in memory and compare with the committed files
//
// The English 2014 classes, species and backgrounds are not SRD data from this API: they are the
// hand-written equivalents of the local Russian data (src/data/catalog/2014/en/*-data.js).
//
// Content is from the SRD 5.2.1, (c) Wizards of the Coast, licensed CC-BY-4.0.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { SPELLCASTING_FOCUS } from '../src/data/catalog/2014/spellcasting-focus.js';

const API = 'https://www.dnd5eapi.co';
const SPELLCASTING_CLASSES = ['bard', 'cleric', 'druid', 'paladin', 'ranger', 'sorcerer', 'warlock', 'wizard'];
const CATALOG_DIR = fileURLToPath(new URL('../src/data/catalog/', import.meta.url));

async function fetchJson(path) {
    const response = await fetch(API + path);
    if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
    return response.json();
}

async function fetchAll(list, getJson) {
    const items = [];
    for (let i = 0; i < list.length; i += 8) {
        items.push(...await Promise.all(list.slice(i, i + 8).map(entry => getJson(entry.url))));
    }
    return items;
}

// Spell lists per spellcasting class as { index, name, level }, in API order.
async function buildSpells(edition, getJson = fetchJson) {
    const spells = {};
    for (const classIndex of SPELLCASTING_CLASSES) {
        const { results } = await getJson(`/api/${edition}/classes/${classIndex}/spells`);
        spells[classIndex] = results.map(({ index, name, level }) => ({ index, name, level }));
    }
    return spells;
}

// Builds the same structure as the Russian 2024 catalog: whole API objects for classes, species,
// backgrounds and feats; only the traits that a species refers to; spell lists per class as
// { index, name, level } in API order.
async function buildRules2024(getJson = fetchJson) {
    const listOf = async name => (await getJson(`/api/2024/${name}`)).results;
    const classes = await fetchAll(await listOf('classes'), getJson);
    const species = await fetchAll(await listOf('species'), getJson);
    const backgrounds = await fetchAll(await listOf('backgrounds'), getJson);
    const feats = await fetchAll(await listOf('feats'), getJson);
    const speciesTraits = new Set(species.flatMap(entry => entry.traits.map(trait => trait.index)));
    const traits = await fetchAll((await listOf('traits')).filter(trait => speciesTraits.has(trait.index)), getJson);
    return { rules: { backgrounds, feats, classes, species, traits }, spells: await buildSpells('2024', getJson) };
}

// Paragraphs of an API text field: an array in 2014, one string with line breaks in 2024.
const paragraphs = value => (Array.isArray(value) ? value : String(value || '').split(/\n\s*/)).map(text => text.trim()).filter(Boolean);

// One Spell detail in a shape shared by both Rules Editions.
function normalizeSpell(spell) {
    return {
        index: spell.index,
        name: spell.name,
        level: spell.level,
        school: spell.school?.index || null,
        castingTime: spell.casting_time,
        range: spell.range,
        components: spell.components || [],
        material: spell.material || null,
        duration: spell.duration,
        concentration: Boolean(spell.concentration),
        ritual: Boolean(spell.ritual),
        description: paragraphs(spell.description ?? spell.desc),
        higherLevel: paragraphs(spell.higher_level)
    };
}

// Every SRD spell of an edition, in API order, as { [index]: detail }.
async function buildSpellDetails(edition, getJson = fetchJson) {
    const { results } = await getJson(`/api/${edition}/spells`);
    const spells = await fetchAll(results, getJson);
    return Object.fromEntries(spells.map(spell => [spell.index, normalizeSpell(spell)]));
}

// One item of equipment in a shape shared by both Rules Editions. `category` is the main kind
// (weapon, armor, tool or the first API category), `categories` lists every category index.
function normalizeEquipment(item) {
    const categories = (item.equipment_categories || [item.equipment_category]).filter(Boolean).map(category => category.index);
    const damage = entry => (entry ? { dice: entry.damage_dice, type: entry.damage_type?.index || null } : null);
    let category = categories[0] || null;
    if (categories.includes('armor')) category = 'armor';
    else if (categories.some(index => index === 'weapon' || index === 'weapons')) category = 'weapon';
    else if (categories.some(index => index.startsWith('tool'))) category = 'tool';
    return {
        index: item.index,
        name: item.name,
        category,
        categories,
        cost: item.cost ? { quantity: item.cost.quantity, unit: item.cost.unit } : null,
        weight: item.weight ?? null,
        damage: damage(item.damage),
        twoHandedDamage: damage(item.two_handed_damage),
        range: item.range ? { normal: item.range.normal ?? null, long: item.range.long ?? null } : null,
        properties: (item.properties || []).map(property => property.index),
        armorClass: item.armor_class
            ? { base: item.armor_class.base, dexBonus: Boolean(item.armor_class.dex_bonus), maxBonus: item.armor_class.max_bonus ?? null }
            : null,
        strMinimum: item.str_minimum || null,
        stealthDisadvantage: Boolean(item.stealth_disadvantage),
        description: paragraphs(item.description ?? item.desc)
    };
}

async function buildEquipment(edition, getJson = fetchJson) {
    const { results } = await getJson(`/api/${edition}/equipment`);
    return (await fetchAll(results, getJson)).map(normalizeEquipment);
}

// ---- 2014 class structure ----
// Language-independent facts about a 2014 class, as ids and numbers only (the localized text stays in
// the hand-written class-data.js files). It is what the creator needs to apply a class to a sheet.
//
// A choice is { choose, from: [option] } or { choose, category }, and an option is
// { item, count } | { bundle: [option] } | { choice }.
function normalizeEquipmentOption(option) {
    if (option.option_type === 'counted_reference') return { item: option.of.index, count: option.count };
    if (option.option_type === 'multiple') return { bundle: option.items.map(normalizeEquipmentOption) };
    if (option.option_type === 'choice') return { choice: normalizeEquipmentChoice(option.choice) };
    throw new Error(`Unknown equipment option type: ${option.option_type}`);
}

function normalizeEquipmentChoice(choice) {
    if (choice.from.option_set_type === 'equipment_category') return { choose: choice.choose, category: choice.from.equipment_category.index };
    return { choose: choice.choose, from: choice.from.options.map(normalizeEquipmentOption) };
}

function normalizeClass2014(cls) {
    const skillChoice = cls.proficiency_choices.find(choice => choice.from.options.every(option => option.item.index.startsWith('skill-')));
    return {
        hitDie: cls.hit_die,
        savingThrows: cls.saving_throws.map(ability => ability.index),
        // Armor, weapon and tool proficiencies (the saving throws are listed above).
        proficiencies: cls.proficiencies.map(proficiency => proficiency.index).filter(index => !index.startsWith('saving-throw-')),
        skillChoices: { choose: skillChoice.choose, from: skillChoice.from.options.map(option => option.item.index.replace(/^skill-/, '')) },
        startingEquipment: cls.starting_equipment.map(entry => ({ item: entry.equipment.index, count: entry.quantity })),
        startingEquipmentChoices: cls.starting_equipment_options.map(normalizeEquipmentChoice)
    };
}

async function buildClassStructure2014(getJson = fetchJson) {
    const { results } = await getJson('/api/2014/classes');
    const classes = await fetchAll(results, getJson);
    return Object.fromEntries(classes.map(cls => [cls.index, normalizeClass2014(cls)]));
}

// Level-1 features of every class and the description of its subclasses, in a shape shared by both
// Rules Editions: { [class index]: { features: [{ index, name, description[] }], subclasses: [{ index, name, summary|null, description[] }] } }.
// Deeper subclass features are not copied.
async function buildClassFeatures(edition, getJson = fetchJson) {
    const { results } = await getJson(`/api/${edition}/classes`);
    const result = {};
    for (const entry of results) {
        const cls = await getJson(entry.url);
        const level = await getJson(`/api/${edition}/classes/${cls.index}/levels/1`);
        const features = await fetchAll(level.features, getJson);
        const subclasses = await fetchAll(cls.subclasses, getJson);
        result[cls.index] = {
            features: features.map(feature => ({ index: feature.index, name: feature.name, description: paragraphs(feature.description ?? feature.desc) })),
            subclasses: subclasses.map(sub => ({
                index: sub.index,
                name: sub.name,
                summary: sub.summary || null,
                description: paragraphs(sub.description ?? sub.desc)
            }))
        };
    }
    return result;
}

// Level 1-20 progression of every class, language-independent, plus the text of each feature it lists.
//   progression { [class]: [{ level, profBonus, abilityScoreImprovements, features[ids],
//                             spellcasting { cantrips, known|null, prepared|null, slots[9] } | null, classSpecific }] }
//   featureText { [feature index]: { name, description[] } }
// Subclass features are not included (they depend on the subclass chosen).
async function buildClassProgression(edition, getJson = fetchJson) {
    const { results } = await getJson(`/api/${edition}/classes`);
    const progression = {};
    const ids = new Map();
    for (const entry of results) {
        const levels = await getJson(`/api/${edition}/classes/${entry.index}/levels`);
        progression[entry.index] = levels.map(level => {
            const slots = level.spellcasting ? Array.from({ length: 9 }, (_, i) => level.spellcasting[`spell_slots_level_${i + 1}`] || 0) : null;
            level.features.forEach(feature => ids.set(feature.index, feature.url));
            return {
                level: level.level,
                profBonus: level.prof_bonus,
                abilityScoreImprovements: level.ability_score_bonuses ?? 0,
                features: level.features.map(feature => feature.index),
                spellcasting: level.spellcasting ? {
                    cantrips: level.spellcasting.cantrips_known ?? 0,
                    known: level.spellcasting.spells_known ?? null,
                    prepared: level.spellcasting.prepared_spells ?? null,
                    slots
                } : null,
                classSpecific: level.class_specific || {}
            };
        });
    }
    const featureText = {};
    const features = await fetchAll([...ids].map(([index, url]) => ({ index, url })), getJson);
    for (const feature of features) featureText[feature.index] = { name: feature.name, description: paragraphs(feature.description ?? feature.desc) };
    return { progression, featureText };
}

// Appends the 2014 spellcasting focus paragraph, which the API's feature text lacks.
function addSpellcastingFocus(features) {
    for (const [index, feature] of features) {
        if (SPELLCASTING_FOCUS.en[index]) feature.description.push(SPELLCASTING_FOCUS.en[index]);
    }
}

const spellsFile = spells => `export const SPELLS = ${JSON.stringify(spells, null, 4)};\n`;

// Spell details and equipment for both editions, as files next to the English catalogs.
async function buildReferenceFiles(getJson = fetchJson) {
    const files = {
        '2014/class-structure.js': `export const CLASS_STRUCTURE = ${JSON.stringify(await buildClassStructure2014(getJson), null, 4)};\n`
    };
    for (const edition of ['2014', '2024']) {
        files[`${edition}/en/spell-details.js`] = `export const SPELL_DETAILS = ${JSON.stringify(await buildSpellDetails(edition, getJson), null, 4)};\n`;
        const classFeatures = await buildClassFeatures(edition, getJson);
        if (edition === '2014') addSpellcastingFocus(Object.values(classFeatures).flatMap(cls => cls.features.map(feature => [feature.index, feature])));
        files[`${edition}/en/class-features.js`] = `export const CLASS_FEATURES = ${JSON.stringify(classFeatures, null, 4)};\n`;
        const { progression, featureText } = await buildClassProgression(edition, getJson);
        if (edition === '2014') addSpellcastingFocus(Object.entries(featureText));
        files[`${edition}/class-progression.js`] = `export const CLASS_PROGRESSION = ${JSON.stringify(progression, null, 4)};\n`;
        files[`${edition}/en/class-feature-text.js`] = `export const FEATURE_TEXT = ${JSON.stringify(featureText, null, 4)};\n`;
        files[`${edition}/en/equipment.js`] = `export const EQUIPMENT = ${JSON.stringify(await buildEquipment(edition, getJson), null, 4)};\n`;
    }
    return files;
}

// File path (relative to src/data/catalog/) -> text.
function formatFiles({ rules, spells }, spells2014) {
    const files = {
        '2024/en/rules-2024.js': `export const RULES_2024 = ${JSON.stringify(rules, null, 4)};\n`,
        '2024/en/spells.js': spellsFile(spells)
    };
    if (spells2014) files['2014/en/spells.js'] = spellsFile(spells2014);
    return files;
}

async function main(args) {
    const files = { ...formatFiles(await buildRules2024(), await buildSpells('2014')), ...await buildReferenceFiles() };
    const check = args.includes('--check');
    let different = 0;
    for (const [name, text] of Object.entries(files)) {
        if (check) {
            const committed = await readFile(CATALOG_DIR + name, 'utf8').catch(() => null);
            // Compare ignoring line-ending conversion done by git on Windows.
            if (committed?.replace(/\r\n/g, '\n') !== text) { different++; console.error(`differs: ${name}`); }
        } else {
            await writeFile(CATALOG_DIR + name, text);
            console.log(`wrote ${name}`);
        }
    }
    if (check) {
        console.log(different ? `${different} file(s) differ from the SRD` : 'committed English SRD data matches the API');
        process.exitCode = different ? 1 : 0;
    }
}

export { SPELLCASTING_CLASSES, buildClassFeatures, buildClassProgression, buildClassStructure2014, buildEquipment, buildReferenceFiles, normalizeClass2014, buildRules2024, buildSpellDetails, buildSpells, formatFiles, normalizeEquipment, normalizeSpell };

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main(process.argv.slice(2));
