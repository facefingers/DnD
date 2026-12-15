// Generates the committed English Rules Catalog files from the 5e-database SRD (ADR-0003).
// The build never runs this: the output is committed, so the app works offline.
//
//   node scripts/fetch-srd.mjs            write src/data/catalog/2024/en/* (rules + spells) and 2014/en/spells.js
//   node scripts/fetch-srd.mjs --check    regenerate in memory and compare with the committed files
//
// The English 2014 classes, species and backgrounds are not SRD data from this API: they are the
// hand-written equivalents of the local Russian data (src/data/catalog/2014/en/*-data.js).
//
// Content is from the SRD 5.2.1, (c) Wizards of the Coast, licensed CC-BY-4.0.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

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

const spellsFile = spells => `export const SPELLS = ${JSON.stringify(spells, null, 4)};\n`;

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
    const files = formatFiles(await buildRules2024(), await buildSpells('2014'));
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

export { SPELLCASTING_CLASSES, buildRules2024, buildSpells, formatFiles };

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main(process.argv.slice(2));
