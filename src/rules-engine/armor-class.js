// Armor class of a Character already on the sheet: the same rule as at creation (engine.js), read from the
// worn armor in the inventory and the current ability scores. Pure.
import { computeArmorClass } from './engine.js';

// `inventory` is the sheet's { armor: [{ itemId, equipped, ... }], ... }, `equipment` the catalog array,
// `classIds` the Character's classes (the best unarmored defense among them counts).
// Returns null when the worn armor cannot be read (a hand-made armor item): then the number stays as the player left it.
function sheetArmorClass({ scores, classIds, inventory, equipment }) {
    const catalog = new Map(equipment.map(item => [item.index, item]));
    const worn = [];
    for (const entry of inventory.armor || []) {
        if (!entry.equipped) continue;
        const item = catalog.get(entry.itemId);
        if (!item?.armorClass) return null;
        worn.push({ item });
    }
    return Math.max(...classIds.map(classId => computeArmorClass(worn, scores, classId).value));
}

export { sheetArmorClass };
