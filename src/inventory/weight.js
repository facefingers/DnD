// Carried weight in pounds against the carrying capacity (Strength × 15, Player's Handbook).

// The catalog gives these by the bundle they are sold in.
const PER_BUNDLE = { 'arrow': 20, 'blowgun-needle': 50, 'crossbow-bolt': 20, 'sling-bullet': 20 };
// Equipment packs have no weight of their own in the 2014 data: the sum of their contents.
const PACKS = { 'burglars-pack': 44.5, 'diplomats-pack': 36, 'dungeoneers-pack': 61.5, 'entertainers-pack': 38, 'explorers-pack': 59, 'priests-pack': 24, 'scholars-pack': 10 };
const COINS_PER_POUND = 50;

const round = value => Math.round(value * 10) / 10;

// `catalogs` are equipment arrays, one per locale: a saved item is found by its id or by either name.
function weightLookup(catalogs) {
    const byKey = new Map();
    for (const entry of catalogs.flat()) {
        const weight = PACKS[entry.index] ?? entry.weight;
        if (typeof weight !== 'number') continue;
        const each = weight / (PER_BUNDLE[entry.index] || 1);
        byKey.set(entry.index, each);
        byKey.set(entry.name.toLowerCase(), each);
    }
    return item => byKey.get(item.itemId) ?? byKey.get(String(item.name || '').trim().toLowerCase()) ?? null;
}

// The weight of one piece: what the player typed, else the catalog's, else unknown (null).
const itemWeight = (item, lookup) => typeof item.weight === 'number' ? item.weight : lookup(item);

function carriedWeight(inventory, money, lookup) {
    let total = 0;
    let unknown = 0;
    for (const item of Object.values(inventory).filter(Array.isArray).flat()) {
        const each = itemWeight(item, lookup);
        if (each === null) unknown++;
        else total += each * (item.count || 1);
    }
    const coins = Object.values(money || {}).reduce((sum, count) => sum + (Number(count) || 0), 0);
    return { total: round(total + coins / COINS_PER_POUND), unknown };
}

const carryingCapacity = strength => (Number(strength) || 0) * 15;

export { carriedWeight, carryingCapacity, itemWeight, weightLookup };
