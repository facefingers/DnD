import { RIX_SEED } from './rix.js';
import { RIX_CONVERTED_SEED } from './rix-converted.js';

// Registry of built-in Characters. Add a seed here to ship another one.
const SEEDS = [RIX_SEED];

const EMPTY_INVENTORY = { weapon: [], armor: [], tool: [], consumable: [], ingredient: [], misc: [] };

// Seeds in the new data model: plain Characters with stored data, no pinned content. Offered once per storage.
const CONVERTED_SEEDS = [RIX_CONVERTED_SEED];

export function getConvertedSeeds() {
    return CONVERTED_SEEDS;
}

export function getSeed(characterId) {
    return SEEDS.find(seed => seed.character.id === characterId) || null;
}

export function getAllSeeds() {
    return SEEDS;
}

// First run only: the caller must invoke this solely when no Characters are stored.
export function createSeedCharacters() {
    return SEEDS.map(seed => JSON.parse(JSON.stringify(seed.character)));
}

export function getDefaultInventory(characterId) {
    const seed = getSeed(characterId);
    return JSON.parse(JSON.stringify(seed ? seed.inventory : EMPTY_INVENTORY));
}
